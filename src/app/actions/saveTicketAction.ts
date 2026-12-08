"use server"

import { eq } from 'drizzle-orm'
import { flattenValidationErrors } from 'next-safe-action'
import { redirect } from 'next/navigation'

import { db } from '@/db'
import { tickets } from '@/db/schema'
import { actionClient } from '@/lib/safe-action'
import { insertTicketSchema, type insertTicketSchemaType } from '@/zod-schemas/ticket'

import { getKindeAccess } from '@/lib/authz'

export const saveTicketAction = actionClient
    .metadata({ actionName: 'saveTicketAction' })
    .schema(insertTicketSchema, {
        handleValidationErrorsShape: async (ve) => flattenValidationErrors(ve).fieldErrors,
    })
    .action(async ({
        parsedInput: ticket
    }: { parsedInput: insertTicketSchemaType }) => {

        const access = await getKindeAccess()

        if (!access.authenticated) redirect('/login')

        // New ticket 
        // All new tickets are open by default - no need to set completed to true
        // createdAt and updatedAt are set by the database
        if (ticket.id === '(New)') {
            const tech = access.canManage
                ? ticket.tech
                : access.user?.email?.trim().toLowerCase()

            if (!tech) throw new Error('Your Kinde user must have an email address to create a ticket')

            const result = await db.insert(tickets).values({
                customerId: ticket.customerId,
                title: ticket.title,
                description: ticket.description,
                tech,
            }).returning({ insertedId: tickets.id })

            return { message: `Ticket ID #${result[0].insertedId} created successfully` }
        }

        // Employees can update only tickets assigned to their Kinde email.
        const [existingTicket] = await db.select()
            .from(tickets)
            .where(eq(tickets.id, ticket.id!))
            .limit(1)

        if (!existingTicket) throw new Error('Ticket not found')

        if (existingTicket.completed && !access.canManage) {
            throw new Error('Only managers and admins can edit completed tickets')
        }

        const userEmail = access.user?.email?.trim().toLowerCase()
        const isAssignedEmployee = userEmail !== undefined
            && existingTicket.tech.trim().toLowerCase() === userEmail

        if (!access.canManage && !isAssignedEmployee) {
            throw new Error('You can only edit tickets assigned to you')
        }

        // Managers and admins may update ticket ownership and customer details.
        // Employees keep the existing assignment and customer association.
        // updatedAt is set by the database
        const result = await db.update(tickets)
            .set({
                ...(access.canManage ? { customerId: ticket.customerId } : {}),
                title: ticket.title,
                description: ticket.description,
                completed: ticket.completed,
                ...(access.canManage ? { tech: ticket.tech } : {}),
            })
            .where(eq(tickets.id, ticket.id!))
            .returning({ updatedId: tickets.id })

        return { message: `Ticket ID #${result[0].updatedId} updated successfully` }

    })
