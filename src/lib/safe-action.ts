import { createSafeActionClient } from 'next-safe-action'
import { z } from 'zod'
import type { NeonDbError } from '@neondatabase/serverless'

export const actionClient = createSafeActionClient({
    defineMetadataSchema() {
        return z.object({
            actionName: z.string(),
        })
    },
    handleServerError(e) {
        if (e.constructor.name === 'NeonDbError') {
            const { code, detail } = e as NeonDbError
            if (code === "23505") {
                // feedback displayed for user 
                // Return a useful validation message for duplicate entries.
                return `Unique entry required. ${detail}`
            }
        }

        if (e.constructor.name === 'NeonDbError') {
            return "Database Error: Your data did not save. Support will be notified."
        }

        return e.message
    }
})
