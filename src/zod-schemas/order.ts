// create for order
import { createSelectSchema, createInsertSchema } from "drizzle-zod"
import { orders } from "@/db/schema"
import { z } from "zod/v4"

export const insertOrderSchema = createInsertSchema(orders, {
    id: z.union([z.string(), z.number(), z.literal("New")]),
    // customerId: (schema) => schema.min(1, "customerId is required"),
    items: (schema) => schema.min(1, "items is required"),
})

export const selectOrderSchema = createSelectSchema(orders)

export type insertOrderSchemaType = z.infer<typeof insertOrderSchema>
export type selectOrderSchemaType = z.infer<typeof selectOrderSchema>

