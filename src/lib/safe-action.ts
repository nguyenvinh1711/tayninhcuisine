import { createSafeActionClient } from "next-safe-action";
import { z } from "zod/v4";
import * as Sentry from "@sentry/nextjs";
import type { NeonDbError } from "@neondatabase/serverless";


export const actionClient = createSafeActionClient({
    defineMetadataSchema() {
        return z.object({
            actionName: z.string(),
        })
    },
    handleServerError(error, utils) {
        console.log("handleServerError", Object.keys(error), error.cause?.constructor.name)
        const { clientInput, metadata } = utils;

        if (error.cause?.constructor.name === "NeonDbError") {
            const { code, detail } = error.cause as NeonDbError
            if (code === "23505") {
                return `Unique entry required. ${detail}`
            }
        }

        Sentry.captureException(error, (scope) => {
            scope.clear()
            scope.setContext("serverError", { message: error.message })
            scope.setContext("metadata", { actionName: metadata?.actionName })
            scope.setContext("clientInput", { clientInput })

            return scope
        })

        if (error.cause?.constructor.name === "NeonDbError") {
            return "Database error: Your data did not save. Support will be notified."
        }

        return error.message
    }
})