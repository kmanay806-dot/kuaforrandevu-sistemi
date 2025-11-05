CREATE TABLE `staff` (
	`id` int AUTO_INCREMENT NOT NULL,
	`barberId` int NOT NULL,
	`userId` int NOT NULL,
	`name` varchar(255) NOT NULL,
	`phone` varchar(20),
	`email` varchar(320),
	`position` varchar(100),
	`joinDate` timestamp NOT NULL DEFAULT (now()),
	`isActive` boolean NOT NULL DEFAULT true,
	`commissionPercentage` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `staff_id` PRIMARY KEY(`id`),
	CONSTRAINT `staff_userId_unique` UNIQUE(`userId`)
);
--> statement-breakpoint
CREATE TABLE `staffAppointments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`staffId` int NOT NULL,
	`customerId` int NOT NULL,
	`serviceId` int NOT NULL,
	`startTime` timestamp NOT NULL,
	`endTime` timestamp NOT NULL,
	`status` enum('pending','confirmed','completed','cancelled') NOT NULL DEFAULT 'pending',
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `staffAppointments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `staffIncome` (
	`id` int AUTO_INCREMENT NOT NULL,
	`staffId` int NOT NULL,
	`appointmentId` int NOT NULL,
	`amount` int NOT NULL,
	`commissionAmount` int NOT NULL,
	`paymentMethod` enum('cash','bank','debt') NOT NULL,
	`incomeDate` timestamp NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `staffIncome_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `staffSpecialties` (
	`id` int AUTO_INCREMENT NOT NULL,
	`staffId` int NOT NULL,
	`serviceId` int NOT NULL,
	`isSpecialist` boolean DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `staffSpecialties_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `staff` ADD CONSTRAINT `staff_barberId_barbers_id_fk` FOREIGN KEY (`barberId`) REFERENCES `barbers`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `staff` ADD CONSTRAINT `staff_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `staffAppointments` ADD CONSTRAINT `staffAppointments_staffId_staff_id_fk` FOREIGN KEY (`staffId`) REFERENCES `staff`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `staffAppointments` ADD CONSTRAINT `staffAppointments_customerId_customers_id_fk` FOREIGN KEY (`customerId`) REFERENCES `customers`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `staffAppointments` ADD CONSTRAINT `staffAppointments_serviceId_services_id_fk` FOREIGN KEY (`serviceId`) REFERENCES `services`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `staffIncome` ADD CONSTRAINT `staffIncome_staffId_staff_id_fk` FOREIGN KEY (`staffId`) REFERENCES `staff`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `staffIncome` ADD CONSTRAINT `staffIncome_appointmentId_staffAppointments_id_fk` FOREIGN KEY (`appointmentId`) REFERENCES `staffAppointments`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `staffSpecialties` ADD CONSTRAINT `staffSpecialties_staffId_staff_id_fk` FOREIGN KEY (`staffId`) REFERENCES `staff`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `staffSpecialties` ADD CONSTRAINT `staffSpecialties_serviceId_services_id_fk` FOREIGN KEY (`serviceId`) REFERENCES `services`(`id`) ON DELETE no action ON UPDATE no action;