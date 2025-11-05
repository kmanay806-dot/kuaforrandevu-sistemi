import { z } from "zod";
import { eq } from "drizzle-orm";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import {
  getBarberByUserId,
  getCustomersByBarberId,
  getServicesByBarberId,
  getTodayAppointmentsByBarberId,
  getMonthlyReport,
  getDb,
} from "./db";
import { barbers, customers, services, appointments, transactions } from "../drizzle/schema";

export const appRouter = router({
  system: systemRouter,
  
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  barber: router({
    getProfile: protectedProcedure.query(async ({ ctx }) => {
      return getBarberByUserId(ctx.user.id);
    }),
    
    updateProfile: protectedProcedure
      .input(z.object({
        salonName: z.string().min(1),
        phone: z.string().min(1),
        address: z.string().optional(),
        workingHours: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        
        const barber = await getBarberByUserId(ctx.user.id);
        if (!barber) throw new Error("Barber profile not found");
        
        await db.update(barbers)
          .set(input)
          .where(eq(barbers.id, barber.id));
        
        return { success: true };
      }),
    
    getTodayAppointments: protectedProcedure.query(async ({ ctx }) => {
      const barber = await getBarberByUserId(ctx.user.id);
      if (!barber) return [];
      return getTodayAppointmentsByBarberId(barber.id);
    }),
    
    getMonthlyReport: protectedProcedure
      .input(z.object({ year: z.number(), month: z.number() }))
      .query(async ({ ctx, input }) => {
        const barber = await getBarberByUserId(ctx.user.id);
        if (!barber) return null;
        return getMonthlyReport(barber.id, input.year, input.month);
      }),
  }),
  
  customers: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      const barber = await getBarberByUserId(ctx.user.id);
      if (!barber) return [];
      return getCustomersByBarberId(barber.id);
    }),
    
    create: protectedProcedure
      .input(z.object({
        name: z.string().min(1),
        phone: z.string().min(1),
        email: z.string().email().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        
        const barber = await getBarberByUserId(ctx.user.id);
        if (!barber) throw new Error("Barber profile not found");
        
        await db.insert(customers).values({
          barberId: barber.id,
          name: input.name,
          phone: input.phone,
          email: input.email,
        });
        
        return { success: true };
      }),
  }),
  
  services: router({
    list: protectedProcedure.query(async ({ ctx }) => {
      const barber = await getBarberByUserId(ctx.user.id);
      if (!barber) return [];
      return getServicesByBarberId(barber.id);
    }),
    
    create: protectedProcedure
      .input(z.object({
        name: z.string().min(1),
        duration: z.number().min(1),
        price: z.number().min(0),
      }))
      .mutation(async ({ ctx, input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        
        const barber = await getBarberByUserId(ctx.user.id);
        if (!barber) throw new Error("Barber profile not found");
        
        await db.insert(services).values({
          barberId: barber.id,
          name: input.name,
          duration: input.duration,
          price: input.price,
        });
        
        return { success: true };
      }),
  }),
  
  appointments: router({
    create: protectedProcedure
      .input(z.object({
        customerId: z.number(),
        serviceId: z.number(),
        startTime: z.date(),
        notes: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        
        const barber = await getBarberByUserId(ctx.user.id);
        if (!barber) throw new Error("Barber profile not found");
        
        const servicesList = await getServicesByBarberId(barber.id);
        const service = servicesList.find((s: any) => s.id === input.serviceId);
        if (!service) throw new Error("Service not found");
        
        const endTime = new Date(input.startTime.getTime() + service.duration * 60000);
        
        await db.insert(appointments).values({
          barberId: barber.id,
          customerId: input.customerId,
          serviceId: input.serviceId,
          startTime: input.startTime,
          endTime: endTime,
          notes: input.notes,
        });
        
        return { success: true };
      }),
    
    updateStatus: protectedProcedure
      .input(z.object({
        appointmentId: z.number(),
        status: z.enum(["pending", "confirmed", "completed", "cancelled", "no_show"]),
      }))
      .mutation(async ({ ctx, input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        
        await db.update(appointments)
          .set({ status: input.status })
          .where(eq(appointments.id, input.appointmentId));
        
        return { success: true };
      }),
  }),
  
  transactions: router({
    create: protectedProcedure
      .input(z.object({
        customerId: z.number(),
        appointmentId: z.number().optional(),
        type: z.enum(["cash", "bank_transfer", "debt"]),
        amount: z.number().min(0),
        notes: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const db = await getDb();
        if (!db) throw new Error("Database not available");
        
        const barber = await getBarberByUserId(ctx.user.id);
        if (!barber) throw new Error("Barber profile not found");
        
        await db.insert(transactions).values({
          barberId: barber.id,
          customerId: input.customerId,
          appointmentId: input.appointmentId,
          type: input.type,
          amount: input.amount,
          notes: input.notes,
          transactionDate: new Date(),
        });
        
        return { success: true };
      }),
  }),
});

export type AppRouter = typeof appRouter;
