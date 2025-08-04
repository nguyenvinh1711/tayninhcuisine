import { relations } from "drizzle-orm";
import { integer, pgTable, varchar, timestamp, text, serial, boolean, jsonb, uniqueIndex } from "drizzle-orm/pg-core";

// customer
export const customers = pgTable("customers", {
    id: serial("id").primaryKey(),
    firstName: varchar({ length: 255 }).notNull(),
    lastName: varchar({ length: 255 }).notNull(),
    phone: varchar().notNull(),
    email: varchar({ length: 255 }).notNull().unique(),
    address1: varchar().notNull(),
    address2: varchar(),
    city: varchar().notNull(),
    state: varchar({ length: 2 }),
    zip: varchar({ length: 7 }).notNull(),
    country: varchar().notNull(),
    notes: text(),
    active: boolean().notNull().default(true),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow().$onUpdate(() => new Date()),
}, (table) => ([
    uniqueIndex("email_idx").on(table.email),
    uniqueIndex("phone_idx").on(table.phone),
]));


// ticket
export const tickets = pgTable("tickets", {
    id: serial("id").primaryKey(),
    customerId: integer("customer_id").notNull().references(() => customers.id),
    title: varchar().notNull(),
    status: varchar("status").notNull().default("open"),
    completed: boolean().notNull().default(false),
    description: text(),
    tech: varchar().notNull().default("unassigned"), // email address
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow().$onUpdate(() => new Date()),
});


// order
export const orders = pgTable("orders", {
    id: serial("id").primaryKey(),
    customerId: integer("customer_id").notNull().references(() => customers.id),
    status: varchar("status").notNull().default("pending"),
    paymentLink: varchar("payment_link").notNull(),
    notes: text().notNull(),
    items: jsonb("items").array().notNull().default([{ id: "1", name: "test", priceId: "1", quantity: 1 }]),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow().$onUpdate(() => new Date()),
});

// create relations
export const customersRelations = relations(customers,
    ({ many }) => ({
        orders: many(orders),
    })
);

export const ticketsRelations = relations(tickets,
    ({ one }) => ({
        customer: one(customers, {
            fields: [tickets.customerId],
            references: [customers.id]
        })
    })
);


export const ordersRelations = relations(orders,
    ({ one }) => ({
        customer: one(customers, {
            fields: [orders.customerId],
            references: [customers.id]
        })
    })
);




// nested
// export const items = pgTable("items", {
//     id: serial("id").primaryKey(),
//     name: varchar("name").notNull(),
//     quantity: integer("quantity").notNull(),
//     priceId: varchar("price_id").notNull(),
//     createdAt: timestamp("created_at").notNull().defaultNow(),
//     updatedAt: timestamp("updated_at").notNull().defaultNow().$onUpdate(() => new Date()),
// });
// export const orderItems = pgTable("order_items", {
//     id: serial("id").primaryKey(),
//     orderId: integer("order_id").notNull().references(() => orders.id),
//     productId: integer("product_id").notNull().references(() => products.id),
//     quantity: integer("quantity").notNull(),
//     price: numeric("price").notNull(),
//     createdAt: timestamp("created_at").notNull().defaultNow(),
//     updatedAt: timestamp("updated_at").notNull().defaultNow().$onUpdate(() => new Date()),
// });

// export const products = pgTable("products", {
//     id: serial("id").primaryKey(),
//     name: varchar("name").notNull(),
//     description: text().notNull(),
//     price: numeric("price").notNull(),
//     createdAt: timestamp("created_at").notNull().defaultNow(),
//     updatedAt: timestamp("updated_at").notNull().defaultNow().$onUpdate(() => new Date()),
// });