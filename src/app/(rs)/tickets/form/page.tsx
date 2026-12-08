import { getCustomer } from "@/lib/queries/getCustomer";
import { getTicket } from "@/lib/queries/getTicket";
import { BackButton } from "@/components/BackButton";
import * as Sentry from "@sentry/nextjs"
import TicketForm from "@/app/(rs)/tickets/form/TicketForm";

import { getKindeAccess } from "@/lib/authz";

import { Users, init as kindeInit } from "@kinde/management-api-js"

export async function generateMetadata({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | undefined }>
}) {
    const { customerId, ticketId } = await searchParams

    if (!customerId && !ticketId) return {
        title: 'Missing Ticket ID or Customer ID'
    }

    if (customerId) return {
        title: `New Ticket for Customer #${customerId}`
    }

    if (ticketId) return {
        title: `Edit Ticket #${ticketId}`
    }
}

export default async function TicketFormPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | undefined }>
}) {
    try {

        const { customerId, ticketId } = await searchParams

        if (!customerId && !ticketId) {
            return (
                <>
                    <h2 className="text-2xl mb-2">Ticket ID or Customer ID required to load ticket form</h2>
                    <BackButton title="Go Back" variant="default" />
                </>
            )
        }

        const { canManage, canViewCompleted, user } = await getKindeAccess()

        // New ticket form 
        if (customerId) {
            const customer = await getCustomer(parseInt(customerId))

            if (!customer) {
                return (
                    <>
                        <h2 className="text-2xl mb-2">Customer ID #{customerId} not found</h2>
                        <BackButton title="Go Back" variant="default" />
                    </>
                )
            }

            if (!customer.active) {
                return (
                    <>
                        <h2 className="text-2xl mb-2">Customer ID #{customerId} is not active.</h2>
                        <BackButton title="Go Back" variant="default" />
                    </>
                )
            }

            // return ticket form 
            if (canManage) {
                kindeInit() // Initializes the Kinde Management API 
                const { users } = await Users.getUsers()

                const techs = users
                    ? users.flatMap(user => user.email
                        ? [{ id: user.email.toLowerCase(), description: user.email.toLowerCase() }]
                        : [])
                    : []

                return <TicketForm customer={customer} techs={techs} isManager={canManage} />
            } else {
                return <TicketForm customer={customer} currentUserEmail={user?.email ?? undefined} />
            }
        }

        // Edit ticket form 
        if (ticketId) {
            const ticket = await getTicket(parseInt(ticketId))

            if (!ticket) {
                return (
                    <>
                        <h2 className="text-2xl mb-2">Ticket ID #{ticketId} not found</h2>
                        <BackButton title="Go Back" variant="default" />
                    </>
                )
            }

            if (ticket.completed && !canViewCompleted) {
                return (
                    <>
                        <h2 className="text-2xl mb-2">You do not have permission to view this completed ticket.</h2>
                        <BackButton title="Back to Tickets" variant="default" />
                    </>
                )
            }

            const customer = await getCustomer(ticket.customerId)

            // return ticket form 
            if (canManage) {
                kindeInit() // Initializes the Kinde Management API 
                const { users } = await Users.getUsers()

                const techs = users ? users.filter((user): user is { email: string } => typeof user.email === "string").map(user => ({ id: user.email?.toLowerCase(), description: user.email?.toLowerCase() })) : []

                return <TicketForm customer={customer} ticket={ticket} techs={techs} isManager={canManage} />
            } else {
                const isEditable = !ticket.completed
                    && user?.email?.toLowerCase() === ticket.tech.toLowerCase()

                return <TicketForm customer={customer} ticket={ticket} isEditable={isEditable} />
            }
        }

    } catch (e) {
        if (e instanceof Error) {
            Sentry.captureException(e)
            throw e
        }
    }
}
