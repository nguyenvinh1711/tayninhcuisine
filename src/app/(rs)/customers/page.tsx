import CustomerSearch from "@/app/(rs)/customers/CustomerSearch"
import { getCustomerSearch } from "@/lib/queries/getCustomerSearch"
import * as Sentry from "@sentry/nextjs"
import CustomerTable from "@/app/(rs)/customers/CustomerTable"

export const metadata = {
    title: "Customers Search",
}

type Props = {
    searchParams: Promise<{ [key: string]: string | undefined }>
}

export default async function Customers({
    searchParams,
}: Props) {
    const { searchText } = await searchParams
    console.log("searchText:", searchText)

    if (!searchText) return <CustomerSearch />

    const span = Sentry.startInactiveSpan({
        name: "getCustomerSearch-2",
    })
    const results = await getCustomerSearch(searchText)
    span.end()
    // console.log("results:", results)

    return (
        <div>
            <CustomerSearch />
            {results.length > 0 ? <CustomerTable data={results} />
                : <p className="mt-4">No results found</p>}
        </div>
    )
}