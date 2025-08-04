import { pgTable, unique, serial, varchar, text, boolean, timestamp } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const customers = pgTable("customers", {
	id: serial().primaryKey().notNull(),
	firstName: varchar({ length: 255 }).notNull(),
	lastName: varchar({ length: 255 }).notNull(),
	phone: varchar().notNull(),
	email: varchar({ length: 255 }).notNull(),
	address1: varchar().notNull(),
	address2: varchar().notNull(),
	city: varchar().notNull(),
	state: varchar({ length: 2 }).notNull(),
	zip: varchar({ length: 7 }).notNull(),
	country: varchar().notNull(),
	notes: text().notNull(),
	active: boolean().default(true).notNull(),
	createdAt: timestamp("created_at", { mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	unique("customers_email_unique").on(table.email),
]);
