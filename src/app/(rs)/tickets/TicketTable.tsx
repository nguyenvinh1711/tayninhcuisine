"use client"

import type { TicketSearchResultsType } from "@/lib/queries/getTicketSearch"

import {
    createColumnHelper,
    flexRender,
    getCoreRowModel,
    ColumnFiltersState,
    SortingState,
    getPaginationRowModel,
    getFilteredRowModel,
    getFacetedUniqueValues,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table"

import {
    CircleCheckIcon,
    CircleXIcon,
    // ChevronRightIcon,
    // ChevronLeftIcon,
    ArrowDown,
    ArrowUp,
    ArrowUpDown,
} from "lucide-react"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

import { useRouter, useSearchParams } from "next/navigation"
import { useState, useMemo, useEffect } from "react"
import { usePolling } from "@/hooks/usePolling"
import { Button } from "@/components/ui/button"
import Filter from "@/components/react-table/Filter"

type Props = {
    data: TicketSearchResultsType,
}

type RowType = TicketSearchResultsType[0]

export default function TicketTable({ data }: Props) {
    const router = useRouter()

    const searchParams = useSearchParams()

    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])

    const [sorting, setSorting] = useState<SortingState>([{
        id: "ticketDate",
        desc: false, // false for ascending
    }])

    // 300000ms = 5 minutes
    usePolling(300000, searchParams.get("searchText"))

    const pageIndex = useMemo(() => {
        const page = searchParams.get("page")

        return page ? parseInt(page) - 1 : 0
    }, [searchParams.get("page")]) // eslint-disable-line react-hooks/exhaustive-deps

    const columnHeadersArray: Array<keyof RowType> = [
        "id",
        "ticketDate",
        "title",
        "tech",
        "firstName",
        "lastName",
        "email",
        "completed",
    ]

    const columnWidths = {
        completed: 150,
        ticketDate: 150,
        title: 150,
        tech: 150,
        firstName: 150,
        lastName: 150,
        email: 150,
    }

    const columnHelper = createColumnHelper<RowType>()

    const columns = columnHeadersArray.map((columnName) => {
        return columnHelper.accessor((row) => {
            const value = row[columnName]
            if (columnName === "ticketDate" && value instanceof Date) {
                return value.toLocaleDateString()
            }
            if (columnName === "completed") {
                return value === true ? "COMPLETED" : "OPEN"
            }
            return value
        }, {
            id: columnName,
            size: columnWidths[columnName as keyof typeof columnWidths] ?? undefined,
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        className="cursor-pointer pl-1 w-full flex justify-between"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    >
                        {columnName[0].toUpperCase() + columnName.slice(1)}

                        {column.getIsSorted() === "asc" && (
                            <ArrowUp className="ml-2 h-4 w-4" />
                        )}

                        {column.getIsSorted() === "desc" && (
                            <ArrowDown className="ml-2 h-4 w-4" />
                        )}

                        {column.getIsSorted() !== "desc" && column.getIsSorted() !== "asc" && (
                            <ArrowUpDown className="ml-2 h-4 w-4" />
                        )}
                    </Button>
                )
            },
            cell: ({ getValue }) => {
                const value = getValue()
                if (columnName === "completed") {
                    return (
                        <div className="grid place-content-center">
                            {value === "OPEN"
                                ? <CircleXIcon className="opacity-25" />
                                : <CircleCheckIcon className="text-green-500" />}
                        </div>
                    )
                }
                return value
            }
        })
    })

    const table = useReactTable({
        columns,
        data,
        onColumnFiltersChange: setColumnFilters,
        onSortingChange: setSorting,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(), // load client-side pagination code
        getFilteredRowModel: getFilteredRowModel(),
        getFacetedUniqueValues: getFacetedUniqueValues(),
        getSortedRowModel: getSortedRowModel(),
        state: {
            sorting,
            columnFilters,
            pagination: {
                pageIndex,
                pageSize: 5
            }
        },
        // initialState: {
        //     pagination: {
        //         // pageIndex: 0,
        //         pageSize: 10,
        //     },
        // },

    })

    useEffect(() => {
        const currentPageIndex = table.getState().pagination.pageIndex
        const pageCount = table.getPageCount()

        if (currentPageIndex >= pageCount && currentPageIndex > 0) {
            const params = new URLSearchParams(searchParams.toString())
            params.set('page', '1')
            router.replace(`?${params.toString()}`, { scroll: false })
            // table.setPageIndex(pageCount - 1)
        }
    }, [table.getState().columnFilters]) // eslint-disable-line react-hooks/exhaustive-deps

    return (
        <div className="mt-6 flex flex-col gap-4" >
            <div className="mt-6 rounded-lg overflow-hidden border border-border">
                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <TableHead key={header.id}
                                        className="bg-secondary p-1"
                                        style={{ width: header.getSize() }}
                                    >
                                        <div>
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}
                                        </div>
                                        {header.column.getCanFilter() ? (
                                            <div className="grid place-content-center">
                                                <Filter
                                                    column={header.column}
                                                    filteredRows={table.
                                                        getFilteredRowModel().rows.map(
                                                            row => row.getValue(header.column.id))}

                                                />

                                            </div>
                                        ) : null}
                                    </TableHead>
                                ))}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows.map((row) => (
                            <TableRow
                                key={row.id}
                                className="cursor-pointer hover:bg-border/25 dark:hover:bg-ring/40"
                                onClick={() => router.push(`/tickets/form?ticketId=${row.original.id}`)}
                            >
                                {row.getVisibleCells().map((cell) => (
                                    <TableCell key={cell.id}>
                                        {flexRender(
                                            cell.column.columnDef.cell,
                                            cell.getContext()
                                        )}
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
            <div className="flex justify-between items-center gap-1 flex-wrap">
                <div>
                    <p className="whitespace-nowrap font-bold">
                        {`Page ${table.getState().pagination.pageIndex + 1} of ${Math.max(table.getPageCount(), 1)}`}
                        &nbsp; &nbsp;
                        {`[${table.getFilteredRowModel().rows.length} ${table.getFilteredRowModel().rows.length !== 1 ? "total results" : "result"}]`}
                    </p>
                    <p className="whitespace-nowrap font-bold">
                    </p>
                </div>
                {/* <div className="flex flex-row gap-1"> */}
                <div className="flex flex-row gap-1">
                    <Button
                        variant="outline"
                        onClick={() => router.refresh()}
                    >
                        Refresh Data
                    </Button>
                    <Button
                        variant="outline"
                        onClick={() => table.resetSorting()}
                    >
                        Reset Sorting
                    </Button>
                    <Button
                        variant="outline"
                        onClick={() => table.resetColumnFilters()}
                    >
                        Reset Filters
                    </Button>
                </div>
                <div className="flex flex-row gap-1">
                    <Button
                        variant="outline"
                        onClick={() => {
                            const newIndex = table.getState().pagination.pageIndex - 1
                            table.setPageIndex(newIndex)
                            const params = new URLSearchParams(searchParams.toString())
                            params.set("page", (newIndex + 1).toString())
                            router.replace(`?${params.toString()}`, { scroll: false })
                        }}
                        disabled={!table.getCanPreviousPage()}
                    >
                        Previous
                    </Button>
                    <Button
                        variant="outline"
                        onClick={() => {
                            const newIndex = table.getState().pagination.pageIndex + 1
                            table.setPageIndex(newIndex)
                            const params = new URLSearchParams(searchParams.toString())
                            params.set("page", (newIndex + 1).toString())
                            router.replace(`?${params.toString()}`, { scroll: false })
                        }}
                        disabled={!table.getCanNextPage()}
                    >
                        Next
                    </Button>

                </div>
                {/* </div> */}
            </div>
        </div >
    )
}