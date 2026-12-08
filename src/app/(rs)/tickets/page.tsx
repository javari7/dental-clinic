import TicketSearch from "@/app/(rs)/tickets/TicketSearch"
import { getOpenTickets } from "@/lib/queries/getOpenTickets"
import { getCompletedTickets } from "@/lib/queries/getCompletedTickets"
import { getTicketSearchResults } from "@/lib/queries/getTicketSearchResults"
import TicketTable from "@/app/(rs)/tickets/TicketTable"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { getKindeAccess } from "@/lib/authz"

export const metadata = {
    title: "Ticket Search",
}

export default async function Tickets({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | undefined }>
}) {
    const { searchText, status } = await searchParams
    const showingCompleted = status === "completed"
    const { canViewCompleted } = await getKindeAccess()

    if (showingCompleted && !canViewCompleted) {
        return <p className="mt-4">You do not have permission to view completed tickets.</p>
    }

    const results = searchText
        ? await getTicketSearchResults(searchText, canViewCompleted)
        : showingCompleted
            ? await getCompletedTickets()
            : await getOpenTickets()

    return (
        <>
            <TicketSearch />
            <div className="mt-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                <h2 className="text-xl font-semibold">
                    {searchText ? "Search Results" : showingCompleted ? "Completed Tickets" : "Open Tickets"}
                </h2>
                <Button asChild variant="outline">
                    <Link className="whitespace-normal text-center" href={showingCompleted ? "/tickets" : "/tickets?status=completed"}>
                        {showingCompleted ? "Show Open Tickets" : "Show Completed Tickets"}
                    </Link>
                </Button>
            </div>
            {results.length ? <TicketTable data={results} /> : (
                <p className="mt-4">
                    {searchText ? "No results found" : showingCompleted ? "No completed tickets found" : "No open tickets found"}
                </p>
            )}
        </>
    )
}
