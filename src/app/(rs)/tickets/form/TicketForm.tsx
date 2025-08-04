"use client"

import { useForm } from "react-hook-form"
import { standardSchemaResolver } from "@hookform/resolvers/standard-schema"
import { Form } from "@/components/ui/form"
import { Button } from "@/components/ui/button"

import { InputWithLabel } from "@/components/inputs/InputWithLabel"
import { TextAreaWithLabel } from "@/components/inputs/TextAreaWithLabel"
import { CheckBoxWithLabel } from "@/components/inputs/CheckBoxWithLabel"

import { insertTicketSchema, type insertTicketSchemaType, type selectTicketSchemaType } from "@/zod-schemas/ticket"
import { selectCustomerSchemaType } from "@/zod-schemas/customer"
import { SelectWithLabel } from "@/components/inputs/SelectWithLabel"

import { useAction } from "next-safe-action/hooks"
import { saveTicketAction } from "@/app/actions/saveTicketAction"
import { toast } from "sonner"
import { LoaderCircle } from "lucide-react"
import { DisplayServerActionResponse } from "@/components/DisplayServerActionResponse"

type Props = {
    customer: selectCustomerSchemaType,
    ticket?: selectTicketSchemaType,
    techs?: {
        id: string,
        description: string
    }[],
    isEditable?: boolean,
    isManager?: boolean | undefined
}

export default function TicketForm({
    customer, ticket, techs,
    isEditable = true,
    isManager = false }: Props) {

    // const isManager = Array.isArray(techs)
    console.log("isManager: ", isManager)

    const defaultValues: insertTicketSchemaType = {
        id: ticket?.id ?? 0,
        customerId: ticket?.customerId ?? customer.id,
        title: ticket?.title ?? "",
        description: ticket?.description ?? "",
        completed: ticket?.completed ?? false,
        tech: ticket?.tech.toLowerCase() ?? "new-ticket@tayninhcuisine.com",
    }

    const form = useForm<insertTicketSchemaType>({
        mode: 'onBlur',
        resolver: standardSchemaResolver(insertTicketSchema),
        defaultValues,
    })

    const {
        execute: executeSave,
        isPending: isSaving,
        reset: resetSaveAction,
        result: saveResult,
    } = useAction(saveTicketAction, {
        onSuccess: ({ data }) => {
            console.log(data)
            if (data?.message) {
                toast.success("Success!", {
                    description: data.message,
                    // resetSaveAction()
                })
            }
        },
        onError: (error) => {
            console.error(error)
            toast.error("Error!", {
                description: "Save Failed",
            })
        },
    })

    async function submitForm(data: insertTicketSchemaType) {
        // console.log(data)
        executeSave(data)
    }


    return (
        <div className="flex flex-col gap-1 sm:px-8">
            <DisplayServerActionResponse result={saveResult} />
            <div>
                <h2 className="">
                    {ticket?.id && isEditable
                        ? "Edit"
                        : ticket?.id
                            ? "View"
                            : "New"} Ticket {ticket?.id ? `# ${ticket.id}` : "Form"}
                </h2>
            </div>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(submitForm)} className="flex flex-col sm:flex-row gap-4 sm:gap-8">
                    <div className="flex flex-col gap-4 w-full max-w-xs">
                        <InputWithLabel<insertTicketSchemaType>
                            fieldTitle="Title"
                            nameInSchema="title"
                            disabled={!isEditable}
                        />

                        {isManager && techs ? (
                            <SelectWithLabel<insertTicketSchemaType>
                                fieldTitle="Tech ID"
                                nameInSchema="tech"
                                data={[
                                    { id: 'new-ticket@tayninhcuisine.com', description: 'new-ticket@tayninhcuisine.com' },
                                    ...techs
                                ]}
                            // disabled={!isEditable}
                            />
                        ) : (
                            <InputWithLabel<insertTicketSchemaType>
                                fieldTitle="Tech"
                                nameInSchema="tech"
                                disabled={true}
                            />
                        )}

                        {ticket?.id ? (
                            <CheckBoxWithLabel<insertTicketSchemaType>
                                fieldTitle="Completed"
                                nameInSchema="completed"
                                message="Yes"
                                disabled={!isEditable}
                            />
                        ) : null}

                        <div className="mt-4 space-y-2">
                            <h3 className="text-lg">
                                Customer Info
                            </h3>
                            <hr className="w-4/5" />
                            <p>{customer.firstName} {customer.lastName}</p>
                            <p>{customer.address1}</p>
                            {customer.address2 && <p>{customer.address2}</p>}
                            <p>{customer.city}, {customer.state} {customer.zip}</p>
                            <p>{customer.country}</p>
                            <hr className="w-4/5" />
                            <p>{customer.email}</p>
                            <p>{customer.phone}</p>
                        </div>

                    </div>

                    <div className="flex flex-col gap-4 w-full max-w-xs">
                        <TextAreaWithLabel<insertTicketSchemaType>
                            fieldTitle="Description"
                            nameInSchema="description"
                            className="h-96"
                            placeholder="Enter description here..."
                            rows={4}
                            disabled={!isEditable}
                        />

                        {isEditable ? (

                            <div className="flex gap-2">
                                <Button
                                    type="submit"
                                    className="w-3/4"
                                    variant="default"
                                    title="Save"
                                    disabled={isSaving}
                                >
                                    {isSaving ?
                                        <><LoaderCircle className="animate-spin" />
                                            Saving</>
                                        : "Save"}
                                </Button>

                                <Button
                                    type="button"
                                    variant="destructive"
                                    title="Reset"
                                    onClick={() => {
                                        form.reset(defaultValues)
                                        resetSaveAction()
                                    }}
                                >
                                    Reset
                                </Button>
                            </div>
                        ) : null}
                    </div>

                </form>
            </Form>
        </div >
    )
}