import { getCustomer } from "@/lib/queries/getCustomer";
import { BackButton } from "@/components/BackButton";
import * as Sentry from "@sentry/nextjs"
// import OrderForm from "./OrderForm";

type Props = {
    searchParams: Promise<{ [key: string]: string | undefined }>
}

export default async function OrderFormPage({
    searchParams,
}: Props) {
    try {
        const { customerId, orderId } = await searchParams
        console.log("customerId:", customerId)

        if (!customerId && !orderId) {

            if (!customerId) {
                return (
                    <>
                        <h2 className="text-2xl mb-2">Customer ID or Order ID not found</h2>
                        <BackButton title="Go Back" variant="default" />
                    </>
                )
            }
            console.log(customerId)
            // put customer form component 
            // return <CustomerForm customer={customerId} />
        }

        // new order 
        if (customerId) {
            const customer = await getCustomer(parseInt(customerId))

            if (!customer) {
                return (
                    <>
                        <h2 className="text-2xl mb-2">Customer not found</h2>
                        <BackButton title="Go Back" variant="default" />
                    </>
                )
            }

            if (!customer.active) {
                return (
                    <>
                        <h2 className="text-2xl mb-2">Customer is not active</h2>
                        <BackButton title="Go Back" variant="default" />
                    </>
                )
            }

            // return <OrderForm customer={customer} />
        }



    } catch (e) {
        if (e instanceof Error) {
            Sentry.captureException(e)
            throw e
        }
    }
}