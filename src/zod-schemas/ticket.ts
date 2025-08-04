// create for ticket
import { createSelectSchema, createInsertSchema } from "drizzle-zod"
import { tickets } from "@/db/schema"
import { z } from "zod/v4"

export const insertTicketSchema = createInsertSchema(tickets, {
    id: z.union([z.string(), z.number(), z.literal("New")]),
    title: (schema) => schema.min(1, "title is required"),
    description: (schema) => schema.min(1, "description is required"),
    tech: (schema) => z.email("invalid email address"),
})

export const selectTicketSchema = createSelectSchema(tickets)

export type insertTicketSchemaType = z.infer<typeof insertTicketSchema>
export type selectTicketSchemaType = z.infer<typeof selectTicketSchema>