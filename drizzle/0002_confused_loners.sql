CREATE TABLE `cashRegisterControl` (
	`id` int AUTO_INCREMENT NOT NULL,
	`barberId` int NOT NULL,
	`date` timestamp NOT NULL,
	`expectedAmount` int NOT NULL,
	`actualAmount` int NOT NULL,
	`difference` int NOT NULL,
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `cashRegisterControl_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `customerPreferences` (
	`id` int AUTO_INCREMENT NOT NULL,
	`customerId` int NOT NULL,
	`preferredServices` text,
	`notes` text,
	`allergies` text,
	`specialRequests` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `customerPreferences_id` PRIMARY KEY(`id`),
	CONSTRAINT `customerPreferences_customerId_unique` UNIQUE(`customerId`)
);
--> statement-breakpoint
CREATE TABLE `packageServices` (
	`id` int AUTO_INCREMENT NOT NULL,
	`packageId` int NOT NULL,
	`serviceId` int NOT NULL,
	`order` int NOT NULL,
	CONSTRAINT `packageServices_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `servicePackages` (
	`id` int AUTO_INCREMENT NOT NULL,
	`barberId` int NOT NULL,
	`name` varchar(255) NOT NULL,
	`description` text,
	`price` int NOT NULL,
	`totalDuration` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `servicePackages_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `socialMediaLinks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`barberId` int NOT NULL,
	`instagram` varchar(255),
	`facebook` varchar(255),
	`tiktok` varchar(255),
	`twitter` varchar(255),
	`whatsapp` varchar(20),
	`website` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `socialMediaLinks_id` PRIMARY KEY(`id`),
	CONSTRAINT `socialMediaLinks_barberId_unique` UNIQUE(`barberId`)
);
--> statement-breakpoint
CREATE TABLE `workingHoursSchedule` (
	`id` int AUTO_INCREMENT NOT NULL,
	`barberId` int NOT NULL,
	`dayOfWeek` int NOT NULL,
	`isOpen` boolean NOT NULL DEFAULT true,
	`openTime` varchar(5),
	`closeTime` varchar(5),
	`breakStartTime` varchar(5),
	`breakEndTime` varchar(5),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `workingHoursSchedule_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `cashRegisterControl` ADD CONSTRAINT `cashRegisterControl_barberId_barbers_id_fk` FOREIGN KEY (`barberId`) REFERENCES `barbers`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `customerPreferences` ADD CONSTRAINT `customerPreferences_customerId_customers_id_fk` FOREIGN KEY (`customerId`) REFERENCES `customers`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `packageServices` ADD CONSTRAINT `packageServices_packageId_servicePackages_id_fk` FOREIGN KEY (`packageId`) REFERENCES `servicePackages`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `packageServices` ADD CONSTRAINT `packageServices_serviceId_services_id_fk` FOREIGN KEY (`serviceId`) REFERENCES `services`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `servicePackages` ADD CONSTRAINT `servicePackages_barberId_barbers_id_fk` FOREIGN KEY (`barberId`) REFERENCES `barbers`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `socialMediaLinks` ADD CONSTRAINT `socialMediaLinks_barberId_barbers_id_fk` FOREIGN KEY (`barberId`) REFERENCES `barbers`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `workingHoursSchedule` ADD CONSTRAINT `workingHoursSchedule_barberId_barbers_id_fk` FOREIGN KEY (`barberId`) REFERENCES `barbers`(`id`) ON DELETE no action ON UPDATE no action;