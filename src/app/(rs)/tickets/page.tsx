import TicketTable from "@/app/(rs)/tickets/TicketTable"
import TicketSearch from "@/app/(rs)/tickets/TicketSearch"
import { getOpenTickets } from "@/lib/queries/getOpenTickets"
import { getTicketSearch } from "@/lib/queries/getTicketSearch"

export const metadata = {
    title: "Tickets Search",
}

type Props = {
    searchParams: Promise<{ [key: string]: string | undefined }>
}

export default async function Tickets({
    searchParams,
}: Props) {
    // sleep 3s

    const { searchText } = await searchParams
    // console.log("searchText:", searchText)
    if (!searchText) {
        const results = await getOpenTickets()


        return (
            <>
                <TicketSearch />
                {results.length > 0 ? <TicketTable data={results} /> : <p className="mt-4">No open tickets</p>}
            </>
        )

    }

    const results = await getTicketSearch(searchText)

    return (
        <div>
            <TicketSearch />
            {results.length > 0 ? <TicketTable data={results} /> : <p className="mt-4">No tickets found</p>}
        </div>
    )
}