import { getCustomer } from "@/lib/queries/getCustomer";
import { BackButton } from "@/components/BackButton";
import * as Sentry from "@sentry/nextjs"
import CustomerForm from "./CustomerForm";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";

type Props = {
    searchParams: Promise<{ [key: string]: string | undefined }>
}

// Generate metadata for the page 
export async function generateMetadata({
    searchParams,
}: Props) {
    const { customerId } = await searchParams

    return {
        title: `Customer Form ${customerId ? `#${customerId}` : 'New'}`
    }
}


export default async function CustomerFormPage({
    searchParams,
}: Props) {
    try {
        const { getPermission } = getKindeServerSession()
        const permission = await getPermission("manager")
        const isManager = permission?.isGranted
        // console.log("isManager:", isManager)
        const { customerId } = await searchParams
        // console.log("customerId:", customerId)

        // Edit customer form 
        if (customerId) {
            const customer = await getCustomer(parseInt(customerId))
            // console.log(customer)
            if (!customer) {
                return (
                    <>
                        <h2 className="text-2xl mb-2">Customer ID #{customerId} not found</h2>
                        <BackButton title="Go Back" variant="default" />
                    </>
                )
            }

            // put customer form component 
            return <CustomerForm key={customerId} isManager={isManager} customer={customer} />
        } else {
            // new customer form component 
            return <CustomerForm key="new" isManager={isManager} />
        }

    } catch (e) {
        if (e instanceof Error) {
            Sentry.captureException(e)
            throw e
        }
    }
}