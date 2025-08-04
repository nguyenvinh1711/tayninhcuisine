import { createSelectSchema, createInsertSchema } from "drizzle-zod"
import { customers } from "@/db/schema"
import { z } from "zod/v4"

export const insertCustomerSchema = createInsertSchema(customers, {
    firstName: (schema) => schema.min(1, "first name is required"),
    lastName: (schema) => schema.min(1, "last name is required"),
    // phone: (schema) => schema.regex(/^\+84[3-9]\d{8}$/, "phone must be a valid Vietnamese number starting with +84"),
    email: (schema) => schema.min(1, "email is required"),
    address1: (schema) => schema.min(1, "address1 is required"),
    address2: (schema) => schema.min(1, "address2 is required"),
    country: (schema) => schema.min(1, "country is required"),
    // state: (schema) => schema.min(1, "state is required"),
    city: (schema) => schema.min(1, "city is required"),
    // zip: (schema) => schema.regex(/^\d{7}$/, "zip must be 7 digits"),
    notes: (schema) => z.optional(schema),
    active: (schema) => schema.default(true),
    // id: (schema) => schema.default(0),
})

export const selectCustomerSchema = createSelectSchema(customers)

export type insertCustomerSchemaType = z.infer<typeof insertCustomerSchema>
export type selectCustomerSchemaType = z.infer<typeof selectCustomerSchema>

