import { db } from "@/db";
import { tickets, customers } from "@/db/schema"
import { and, eq, ilike, or, sql, asc } from "drizzle-orm"

export async function getTicketSearchResults(searchText: string, includeCompleted = false) {
    const searchMatch = or(
        ilike(tickets.title, `%${searchText}%`),
        ilike(tickets.tech, `%${searchText}%`),
        ilike(customers.email, `%${searchText}%`),
        ilike(customers.phone, `%${searchText}%`),
        ilike(customers.city, `%${searchText}%`),
        ilike(customers.zip, `%${searchText}%`),
        sql`lower(concat(${customers.firstName}, ' ', ${customers.lastName})) LIKE ${`%${searchText.toLowerCase().replace(' ', '%')}%`}`,
    )

    const results = await db.select({
        id: tickets.id,
        ticketDate: tickets.createdAt,
        title: tickets.title,
        firstName: customers.firstName,
        lastName: customers.lastName,
        email: customers.email,
        tech: tickets.tech,
        completed: tickets.completed,
    })
        .from(tickets)
        .leftJoin(customers, eq(tickets.customerId, customers.id))
        .where(includeCompleted ? searchMatch : and(searchMatch, eq(tickets.completed, false)))
        .orderBy(asc(tickets.createdAt))

    return results
}

export type TicketSearchResultsType = Awaited<ReturnType<typeof getTicketSearchResults>>
