import CustomerSearch from "@/app/(rs)/customers/CustomerSearch"
import { getCustomerSearchResults } from "@/lib/queries/getCustomerSearchResults"
import { getCustomers } from "@/lib/queries/getCustomers"
import CustomerTable from "@/app/(rs)/customers/CustomerTable"

export const metadata = {
    title: "Customers",
}

export default async function Customers({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | undefined }>
}) {
    const { searchText } = await searchParams

    const results = searchText
        ? await getCustomerSearchResults(searchText)
        : await getCustomers()

    return (
        <>
            <CustomerSearch />
            {results.length ? <CustomerTable data={results} /> : (
                <p className="mt-4">
                    {searchText ? "No results found" : "No customers found"}
                </p>
            )}
        </>
    )
}
