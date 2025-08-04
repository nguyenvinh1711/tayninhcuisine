import { getTicket } from "@/lib/queries/getTicket";
import { getCustomer } from "@/lib/queries/getCustomer";
import { BackButton } from "@/components/BackButton";
import * as Sentry from "@sentry/nextjs"
import TicketForm from "./TicketForm";

import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server"
import { Users, init as kindeInit } from "@kinde/management-api-js"


type Props = {
    searchParams: Promise<{ [key: string]: string | undefined }>
}

export async function generateMetadata({
    searchParams,
}: Props) {
    const { customerId, ticketId } = await searchParams
    console.log("customerId:", customerId)
    console.log("ticketId:", ticketId)

    if (!customerId && !ticketId) {
        return {
            title: `Missing Customer ID or Ticket ID`
        }
    }

    if (customerId) {
        return {
            title: `New Ticket for Customer ID ${customerId}`
        }
    }

    if (ticketId) {
        return {
            title: `Edit Ticket #${ticketId}`
        }
    }

    return {
        title: `Ticket Form`
    }
}

export default async function TicketFormPage({
    searchParams,
}: Props) {
    try {
        const { customerId, ticketId } = await searchParams
        console.log("customerId:", customerId)

        if (!customerId && !ticketId) {
            return (
                <>
                    <h2 className="text-2xl mb-2">Customer ID or Order ID not found</h2>
                    <BackButton title="Go Back" variant="default" />
                </>
            )
        }

        const { getPermission, getUser } = getKindeServerSession()
        const [managerPermission, user] = await Promise.all([
            getPermission("manager"),
            getUser()
        ])
        const isManager = managerPermission?.isGranted

        // new ticket form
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
                        <h2 className="text-2xl mb-2">Customer ID #{customerId} is not active</h2>
                        <BackButton title="Go Back" variant="default" />
                    </>
                )
            }

            // return ticket form 
            if (!isManager) {
                return <TicketForm customer={customer} />

            } else {
                kindeInit() //initialize the kinde management api
                const { users } = await Users.getUsers()
                const techs = users ? users.map((user) =>
                ({
                    id: user.email?.toLowerCase() ?? "",
                    description: user.email?.toLowerCase() ?? ""
                })) : []

                return <TicketForm customer={customer} techs={techs} isManager={isManager} />
            }
        }

        // edit ticket form
        if (ticketId) {
            const ticket = await getTicket(parseInt(ticketId))
            console.log("ticket:", ticket)
            if (!ticket) {
                return (
                    <>
                        <h2 className="text-2xl mb-2">Ticket not found</h2>
                        <BackButton title="Go Back" variant="default" />
                    </>
                )
            }
            const customer = await getCustomer(ticket.customerId)

            if (!isManager) {
                const isEditable = user?.email?.toLowerCase() === ticket.tech.toLowerCase()
                return <TicketForm customer={customer} ticket={ticket} isEditable={isEditable} />

            } else {
                kindeInit() //initialize the kinde management api
                const { users } = await Users.getUsers()
                const techs = users ? users.map((user) =>
                    ({ id: user.email!, description: user.email! })) : []

                return <TicketForm customer={customer} techs={techs} ticket={ticket} />
            }
        }

    } catch (e) {
        if (e instanceof Error) {
            Sentry.captureException(e)
            throw e
        }
    }
}