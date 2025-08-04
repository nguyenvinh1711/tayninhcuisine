"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Form } from "@/components/ui/form"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"

import { insertOrderSchema, type insertOrderSchemaType, type selectOrderSchemaType } from "@/zod-schemas/order"

type Props = {
    order?: selectOrderSchemaType,
}

// const formSchema = insertCustomerSchema.omit({
//     id: true,
//     active: true,
//     createdAt: true,
//     updatedAt: true,
// })

export default function OrderForm({ order }: Props) {
    const defaultValues: insertOrderSchemaType = {
        id: order?.id ?? 0,
        customerId: order?.customerId ?? 0,
        status: order?.status ?? "pending",
        paymentLink: order?.paymentLink ?? "",
        notes: order?.notes ?? "",
        items: order?.items ?? [],
        // createdAt: order?.createdAt ?? new Date(),
        // updatedAt: order?.updatedAt ?? new Date(),
    }

    const form = useForm<insertOrderSchemaType>({
        mode: 'onBlur',
        resolver: zodResolver(insertOrderSchema),
        defaultValues,
    })

    async function submitForm(data: insertOrderSchemaType) {
        console.log(data)
    }


    return (
        <div className="flex flex-col gap-1 sm:px-8">
            <div>
                <h2 className="">
                    {order?.id ? "Edit" : "New"} Order Form
                </h2>
            </div>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(submitForm)} className="flex flex-col sm:flex-row gap-4 sm:gap-8">
                    <p>{JSON.stringify(form.getValues())}</p>
                    {/* <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>First Name</FormLabel>
                                <FormControl>
                                    <Input {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button type="submit">Submit</Button> */}
                </form>
            </Form>
        </div>
    )
}