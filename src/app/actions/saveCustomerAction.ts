"use server"

import { eq } from "drizzle-orm"
import { flattenValidationErrors } from "next-safe-action"
import { redirect } from "next/navigation"

// import { z } from "zod/v4"
import { db } from "@/db"
import { customers } from "@/db/schema"
import { actionClient } from "@/lib/safe-action"
import { insertCustomerSchema, type insertCustomerSchemaType } from "@/zod-schemas/customer"
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server"


export const saveCustomerAction = actionClient
    .metadata({ actionName: "saveCustomerAction" })
    .inputSchema(insertCustomerSchema, {
        handleValidationErrorsShape: async (ve) => flattenValidationErrors(ve).fieldErrors,
    })
    .action(async ({ parsedInput: customer }: { parsedInput: insertCustomerSchemaType }) => {
        console.log("saveCustomerAction:", customer)
        const { isAuthenticated } = getKindeServerSession()
        const isAuth = await isAuthenticated()

        if (!isAuth) {
            redirect("/login")
        }

        if (customer.id === 0) { // create new customer
            const result = await db
                .insert(customers)
                .values(
                    {
                        ...customer,
                        ...(customer.address2?.trim() ? { address2: customer.address2 } : {}), // optional 
                        ...(customer.notes?.trim() ? { notes: customer.notes } : {}), // optional 
                    }
                ).returning({ insertedId: customers.id })
            // console.log("results:", result)

            return {
                message: `Customer ID #${result[0].insertedId} ${customer.firstName} ${customer.lastName} created successfully`,
            }
        }
        else { // update existing customer
            const result = await db
                .update(customers)
                .set({
                    ...customer,
                    ...(customer.address2?.trim() ? { address2: customer.address2 } : {}), // optional 
                    ...(customer.notes?.trim() ? { notes: customer.notes } : {}), // optional 
                })
                .where(eq(customers.id, customer.id!))
                .returning({ updatedId: customers.id })

            return {
                message: `Customer ID #${result[0].updatedId} ${customer.firstName} ${customer.lastName} updated successfully`,
            }
        }
    })