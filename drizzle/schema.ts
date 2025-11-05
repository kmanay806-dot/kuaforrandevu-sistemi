import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Kuaför (Salon) tablosu - Her kuaför için profil bilgileri
 */
export const barbers = mysqlTable("barbers", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().unique().references(() => users.id),
  salonName: varchar("salonName", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  address: text("address"),
  workingHours: text("workingHours"), // JSON format
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Barber = typeof barbers.$inferSelect;
export type InsertBarber = typeof barbers.$inferInsert;

/**
 * Müşteri tablosu
 */
export const customers = mysqlTable("customers", {
  id: int("id").autoincrement().primaryKey(),
  barberId: int("barberId").notNull().references(() => barbers.id),
  name: varchar("name", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  email: varchar("email", { length: 320 }),
  totalSpent: int("totalSpent").default(0), // Toplam harcama (kuruş cinsinden)
  debt: int("debt").default(0), // Borç (kuruş cinsinden)
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Customer = typeof customers.$inferSelect;
export type InsertCustomer = typeof customers.$inferInsert;

/**
 * Hizmet türü tablosu
 */
export const services = mysqlTable("services", {
  id: int("id").autoincrement().primaryKey(),
  barberId: int("barberId").notNull().references(() => barbers.id),
  name: varchar("name", { length: 255 }).notNull(),
  duration: int("duration").notNull(), // Dakika cinsinden
  price: int("price").notNull(), // Kuruş cinsinden
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Service = typeof services.$inferSelect;
export type InsertService = typeof services.$inferInsert;

/**
 * Randevu tablosu
 */
export const appointments = mysqlTable("appointments", {
  id: int("id").autoincrement().primaryKey(),
  barberId: int("barberId").notNull().references(() => barbers.id),
  customerId: int("customerId").notNull().references(() => customers.id),
  serviceId: int("serviceId").notNull().references(() => services.id),
  startTime: timestamp("startTime").notNull(),
  endTime: timestamp("endTime").notNull(),
  status: mysqlEnum("status", ["pending", "confirmed", "completed", "cancelled", "no_show"]).default("pending").notNull(),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Appointment = typeof appointments.$inferSelect;
export type InsertAppointment = typeof appointments.$inferInsert;

/**
 * Kasa işlemi tablosu
 */
export const transactions = mysqlTable("transactions", {
  id: int("id").autoincrement().primaryKey(),
  barberId: int("barberId").notNull().references(() => barbers.id),
  customerId: int("customerId").notNull().references(() => customers.id),
  appointmentId: int("appointmentId").references(() => appointments.id),
  type: mysqlEnum("type", ["cash", "bank_transfer", "debt"]).notNull(),
  amount: int("amount").notNull(), // Kuruş cinsinden
  notes: text("notes"),
  transactionDate: timestamp("transactionDate").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = typeof transactions.$inferInsert;

/**
 * Paket hizmetler tablosu - Birden fazla hizmetin kombinasyonu
 */
export const servicePackages = mysqlTable("servicePackages", {
  id: int("id").autoincrement().primaryKey(),
  barberId: int("barberId").notNull().references(() => barbers.id),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  price: int("price").notNull(), // Kuruş cinsinden
  totalDuration: int("totalDuration").notNull(), // Dakika cinsinden
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ServicePackage = typeof servicePackages.$inferSelect;
export type InsertServicePackage = typeof servicePackages.$inferInsert;

/**
 * Paket hizmetleri oluşturan hizmetler (junction table)
 */
export const packageServices = mysqlTable("packageServices", {
  id: int("id").autoincrement().primaryKey(),
  packageId: int("packageId").notNull().references(() => servicePackages.id),
  serviceId: int("serviceId").notNull().references(() => services.id),
  order: int("order").notNull(),
});

export type PackageService = typeof packageServices.$inferSelect;
export type InsertPackageService = typeof packageServices.$inferInsert;

/**
 * Kuaför sosyal medya linkleri
 */
export const socialMediaLinks = mysqlTable("socialMediaLinks", {
  id: int("id").autoincrement().primaryKey(),
  barberId: int("barberId").notNull().unique().references(() => barbers.id),
  instagram: varchar("instagram", { length: 255 }),
  facebook: varchar("facebook", { length: 255 }),
  tiktok: varchar("tiktok", { length: 255 }),
  twitter: varchar("twitter", { length: 255 }),
  whatsapp: varchar("whatsapp", { length: 20 }),
  website: varchar("website", { length: 255 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SocialMediaLink = typeof socialMediaLinks.$inferSelect;
export type InsertSocialMediaLink = typeof socialMediaLinks.$inferInsert;

/**
 * Kuaför çalışma saatleri (gün bazında)
 */
export const workingHoursSchedule = mysqlTable("workingHoursSchedule", {
  id: int("id").autoincrement().primaryKey(),
  barberId: int("barberId").notNull().references(() => barbers.id),
  dayOfWeek: int("dayOfWeek").notNull(), // 0-6 (Pazar-Cumartesi)
  isOpen: boolean("isOpen").default(true).notNull(),
  openTime: varchar("openTime", { length: 5 }), // HH:MM format
  closeTime: varchar("closeTime", { length: 5 }), // HH:MM format
  breakStartTime: varchar("breakStartTime", { length: 5 }),
  breakEndTime: varchar("breakEndTime", { length: 5 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type WorkingHoursSchedule = typeof workingHoursSchedule.$inferSelect;
export type InsertWorkingHoursSchedule = typeof workingHoursSchedule.$inferInsert;

/**
 * Kasa kontrol ve eksik para takibi
 */
export const cashRegisterControl = mysqlTable("cashRegisterControl", {
  id: int("id").autoincrement().primaryKey(),
  barberId: int("barberId").notNull().references(() => barbers.id),
  date: timestamp("date").notNull(),
  expectedAmount: int("expectedAmount").notNull(), // Kuruş cinsinden
  actualAmount: int("actualAmount").notNull(), // Kuruş cinsinden
  difference: int("difference").notNull(), // Kuruş cinsinden (negatif = eksik)
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type CashRegisterControl = typeof cashRegisterControl.$inferSelect;
export type InsertCashRegisterControl = typeof cashRegisterControl.$inferInsert;

/**
 * Müşteri notları ve tercihler
 */
export const customerPreferences = mysqlTable("customerPreferences", {
  id: int("id").autoincrement().primaryKey(),
  customerId: int("customerId").notNull().unique().references(() => customers.id),
  preferredServices: text("preferredServices"), // JSON array
  notes: text("notes"),
  allergies: text("allergies"),
  specialRequests: text("specialRequests"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CustomerPreferences = typeof customerPreferences.$inferSelect;
export type InsertCustomerPreferences = typeof customerPreferences.$inferInsert;

/**
 * Çalışan (Staff) tablosu - Salon sahibinin yanında çalışanlar
 */
export const staff = mysqlTable("staff", {
  id: int("id").autoincrement().primaryKey(),
  barberId: int("barberId").notNull().references(() => barbers.id),
  userId: int("userId").notNull().unique().references(() => users.id),
  name: varchar("name", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  email: varchar("email", { length: 320 }),
  position: varchar("position", { length: 100 }),
  joinDate: timestamp("joinDate").defaultNow().notNull(),
  isActive: boolean("isActive").default(true).notNull(),
  commissionPercentage: int("commissionPercentage").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Staff = typeof staff.$inferSelect;
export type InsertStaff = typeof staff.$inferInsert;

/**
 * Çalışan randevusu - Her çalışanın kendi randevuları
 */
export const staffAppointments = mysqlTable("staffAppointments", {
  id: int("id").autoincrement().primaryKey(),
  staffId: int("staffId").notNull().references(() => staff.id),
  customerId: int("customerId").notNull().references(() => customers.id),
  serviceId: int("serviceId").notNull().references(() => services.id),
  startTime: timestamp("startTime").notNull(),
  endTime: timestamp("endTime").notNull(),
  status: mysqlEnum("status", ["pending", "confirmed", "completed", "cancelled"]).default("pending").notNull(),
  notes: text("notes"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type StaffAppointment = typeof staffAppointments.$inferSelect;
export type InsertStaffAppointment = typeof staffAppointments.$inferInsert;

/**
 * Çalışan geliri - Her çalışanın kazancı
 */
export const staffIncome = mysqlTable("staffIncome", {
  id: int("id").autoincrement().primaryKey(),
  staffId: int("staffId").notNull().references(() => staff.id),
  appointmentId: int("appointmentId").notNull().references(() => staffAppointments.id),
  amount: int("amount").notNull(),
  commissionAmount: int("commissionAmount").notNull(),
  paymentMethod: mysqlEnum("paymentMethod", ["cash", "bank", "debt"]).notNull(),
  incomeDate: timestamp("incomeDate").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type StaffIncome = typeof staffIncome.$inferSelect;
export type InsertStaffIncome = typeof staffIncome.$inferInsert;

/**
 * Çalışan uzmanlıkları - Çalışanların hangi hizmetlerde uzman olduğu
 */
export const staffSpecialties = mysqlTable("staffSpecialties", {
  id: int("id").autoincrement().primaryKey(),
  staffId: int("staffId").notNull().references(() => staff.id),
  serviceId: int("serviceId").notNull().references(() => services.id),
  isSpecialist: boolean("isSpecialist").default(false),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type StaffSpecialty = typeof staffSpecialties.$inferSelect;
export type InsertStaffSpecialty = typeof staffSpecialties.$inferInsert;


/**
 * Abonelik tablosu - Salon sahibinin abonelik bilgileri
 */
export const subscriptions = mysqlTable("subscriptions", {
  id: int("id").autoincrement().primaryKey(),
  barberId: int("barberId").notNull().unique().references(() => barbers.id),
  stripeCustomerId: varchar("stripeCustomerId", { length: 255 }).notNull().unique(),
  stripeSubscriptionId: varchar("stripeSubscriptionId", { length: 255 }),
  plan: mysqlEnum("plan", ["free", "premium"]).default("free").notNull(),
  status: mysqlEnum("status", ["active", "cancelled", "expired"]).default("active").notNull(),
  trialStartDate: timestamp("trialStartDate"),
  trialEndDate: timestamp("trialEndDate"),
  subscriptionStartDate: timestamp("subscriptionStartDate"),
  subscriptionEndDate: timestamp("subscriptionEndDate"),
  nextBillingDate: timestamp("nextBillingDate"),
  pricePerMonth: int("pricePerMonth").default(29900), // 299.00 TL in cents
  isTrialActive: boolean("isTrialActive").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Subscription = typeof subscriptions.$inferSelect;
export type InsertSubscription = typeof subscriptions.$inferInsert;

/**
 * Ödeme geçmişi - Stripe ödeme işlemleri
 */
export const payments = mysqlTable("payments", {
  id: int("id").autoincrement().primaryKey(),
  barberId: int("barberId").notNull().references(() => barbers.id),
  stripePaymentIntentId: varchar("stripePaymentIntentId", { length: 255 }).notNull().unique(),
  amount: int("amount").notNull(), // Amount in cents
  currency: varchar("currency", { length: 3 }).default("TRY").notNull(),
  status: mysqlEnum("status", ["pending", "succeeded", "failed", "cancelled"]).default("pending").notNull(),
  paymentMethod: varchar("paymentMethod", { length: 50 }),
  description: text("description"),
  invoiceUrl: text("invoiceUrl"),
  receiptUrl: text("receiptUrl"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Payment = typeof payments.$inferSelect;
export type InsertPayment = typeof payments.$inferInsert;

/**
 * Abonelik olayları - Abonelik değişiklikleri ve olayları
 */
export const subscriptionEvents = mysqlTable("subscriptionEvents", {
  id: int("id").autoincrement().primaryKey(),
  barberId: int("barberId").notNull().references(() => barbers.id),
  eventType: mysqlEnum("eventType", [
    "trial_started",
    "trial_ending_soon",
    "trial_ended",
    "subscription_created",
    "subscription_renewed",
    "subscription_cancelled",
    "subscription_expired",
    "payment_succeeded",
    "payment_failed",
  ]).notNull(),
  description: text("description"),
  metadata: text("metadata"), // JSON
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SubscriptionEvent = typeof subscriptionEvents.$inferSelect;
export type InsertSubscriptionEvent = typeof subscriptionEvents.$inferInsert;
