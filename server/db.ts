import { and, eq, gte, lt, lte } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, barbers, customers, services, appointments, transactions as transactionsTable, workingHoursSchedule, socialMediaLinks, servicePackages, packageServices, cashRegisterControl, customerPreferences } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

/**
 * Kuaför bilgilerini user ID'si ile getir
 */
export async function getBarberByUserId(userId: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(barbers).where(eq(barbers.userId, userId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

/**
 * Kuaför ID'sine göre müşterileri getir
 */
export async function getCustomersByBarberId(barberId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(customers).where(eq(customers.barberId, barberId));
}

/**
 * Kuaför ID'sine göre hizmetleri getir
 */
export async function getServicesByBarberId(barberId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(services).where(eq(services.barberId, barberId));
}

/**
 * Kuaför ID'sine göre bugünün randevularını getir
 */
export async function getTodayAppointmentsByBarberId(barberId: number) {
  const db = await getDb();
  if (!db) return [];
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  return await db
    .select()
    .from(appointments)
    .where(
      and(
        eq(appointments.barberId, barberId),
        gte(appointments.startTime, today),
        lt(appointments.startTime, tomorrow)
      )
    )
    .orderBy(appointments.startTime);
}

/**
 * Kuaför ID'sine göre ay sonu raporu oluştur
 */
export async function getMonthlyReport(barberId: number, year: number, month: number) {
  const db = await getDb();
  if (!db) return null;
  
  const startDate = new Date(year, month - 1, 1);
  const endDate = new Date(year, month, 0, 23, 59, 59);
  
  const transactionsList = await db
    .select()
    .from(transactionsTable)
    .where(
      and(
        eq(transactionsTable.barberId, barberId),
        gte(transactionsTable.transactionDate, startDate),
        lte(transactionsTable.transactionDate, endDate)
      )
    );
  
  const cashTotal = transactionsList
    .filter((t) => t.type === 'cash')
    .reduce((sum: number, t) => sum + t.amount, 0);
  
  const bankTotal = transactionsList
    .filter((t) => t.type === 'bank_transfer')
    .reduce((sum: number, t) => sum + t.amount, 0);
  
  const debtTotal = transactionsList
    .filter((t) => t.type === 'debt')
    .reduce((sum: number, t) => sum + t.amount, 0);
  
  return {
    month,
    year,
    cash: cashTotal,
    bankTransfer: bankTotal,
    debt: debtTotal,
    total: cashTotal + bankTotal,
  };
}

/**
 * Çalışma saatlerini gün bazında getir
 */
export async function getWorkingHours(barberId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(workingHoursSchedule).where(eq(workingHoursSchedule.barberId, barberId));
}

/**
 * Sosyal medya linklerini getir
 */
export async function getSocialMediaLinks(barberId: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(socialMediaLinks).where(eq(socialMediaLinks.barberId, barberId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

/**
 * Paket hizmetleri getir
 */
export async function getServicePackages(barberId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(servicePackages).where(eq(servicePackages.barberId, barberId));
}

/**
 * Müşteri tercihlerini getir
 */
export async function getCustomerPreferences(customerId: number) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(customerPreferences).where(eq(customerPreferences.customerId, customerId)).limit(1);
  return result.length > 0 ? result[0] : null;
}

/**
 * Kasa kontrol kayıtlarını getir
 */
export async function getCashRegisterControls(barberId: number, year: number, month: number) {
  const db = await getDb();
  if (!db) return [];
  
  const startDate = new Date(year, month - 1, 1);
  const endDate = new Date(year, month, 0, 23, 59, 59);
  
  return await db
    .select()
    .from(cashRegisterControl)
    .where(
      and(
        eq(cashRegisterControl.barberId, barberId),
        gte(cashRegisterControl.date, startDate),
        lte(cashRegisterControl.date, endDate)
      )
    );
}

/**
 * Çakışan randevuları kontrol et
 */
export async function checkConflictingAppointments(
  barberId: number,
  startTime: Date,
  endTime: Date,
  excludeAppointmentId?: number
) {
  const db = await getDb();
  if (!db) return false;
  
  const conflicting = await db
    .select()
    .from(appointments)
    .where(
      and(
        eq(appointments.barberId, barberId),
        gte(appointments.startTime, startTime),
        lt(appointments.startTime, endTime)
      )
    );
  
  if (excludeAppointmentId) {
    return conflicting.some((apt: any) => apt.id !== excludeAppointmentId);
  }
  
  return conflicting.length > 0;
}

/**
 * En yoğun saatleri ve günleri getir
 */
export async function getBusyHoursAndDays(barberId: number, year: number, month: number) {
  const db = await getDb();
  if (!db) return { busyHours: [], busyDays: [] };
  
  const startDate = new Date(year, month - 1, 1);
  const endDate = new Date(year, month, 0, 23, 59, 59);
  
  const monthAppointments = await db
    .select()
    .from(appointments)
    .where(
      and(
        eq(appointments.barberId, barberId),
        gte(appointments.startTime, startDate),
        lte(appointments.startTime, endDate)
      )
    );
  
  const hourMap: Record<number, number> = {};
  const dayMap: Record<number, number> = {};
  
  monthAppointments.forEach((apt: any) => {
    const hour = apt.startTime.getHours();
    const day = apt.startTime.getDate();
    
    hourMap[hour] = (hourMap[hour] || 0) + 1;
    dayMap[day] = (dayMap[day] || 0) + 1;
  });
  
  const busyHours = Object.entries(hourMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([hour]) => parseInt(hour));
  
  const busyDays = Object.entries(dayMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([day]) => parseInt(day));
  
  return { busyHours, busyDays };
}
