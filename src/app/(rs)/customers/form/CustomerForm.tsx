"use client"

import { useForm } from "react-hook-form"
// import { zodResolver } from "@hookform/resolvers/zod"
import { standardSchemaResolver } from "@hookform/resolvers/standard-schema"
import { Form } from "@/components/ui/form"
import { Button } from "@/components/ui/button"

import { InputWithLabel } from "@/components/inputs/InputWithLabel"
import { SelectWithLabel } from "@/components/inputs/SelectWithLabel"
import { TextAreaWithLabel } from "@/components/inputs/TextAreaWithLabel"
import { CheckBoxWithLabel } from "@/components/inputs/CheckBoxWithLabel"

import { insertCustomerSchema, type insertCustomerSchemaType, type selectCustomerSchemaType } from "@/zod-schemas/customer"
import { countryStateData } from "@/constants/StatesArray"

import { useAction } from "next-safe-action/hooks"
import { saveCustomerAction } from "@/app/actions/saveCustomerAction"
import { toast } from "sonner"
import { LoaderCircle } from "lucide-react"
import { DisplayServerActionResponse } from "@/components/DisplayServerActionResponse"

import { useSearchParams } from "next/navigation"
import { useEffect } from "react"

type Props = {
    customer?: selectCustomerSchemaType,
    isManager: boolean | undefined,
}

export default function CustomerForm({ customer, isManager = false }: Props) {
    // another way to check if the user is authorized
    // const permObj = getPermissions()
    // const isAuthorized = !isLoading && permObj.permissions.some(p => p === "manager" || p === "admin")
    const searchParams = useSearchParams()
    const hasCustomerId = searchParams.has("customerId")

    const emptyValues: insertCustomerSchemaType = {
        active: true,
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        address1: "",
        address2: "",
        city: "",
        zip: "",
        country: ""
    }
    // console.log("emptyValues:", emptyValues)

    const defaultValues: insertCustomerSchemaType = hasCustomerId ? {
        id: customer?.id ?? 0,
        firstName: customer?.firstName ?? "",
        lastName: customer?.lastName ?? "",
        phone: customer?.phone ?? "",
        email: customer?.email ?? "",
        address1: customer?.address1 ?? "",
        address2: customer?.address2 ?? "",
        city: customer?.city ?? "",
        state: customer?.state ?? "",
        zip: customer?.zip ?? "",
        country: customer?.country ?? "",
        notes: customer?.notes ?? "",
        active: customer?.active ?? true,
    } : emptyValues

    const form = useForm<insertCustomerSchemaType>({
        mode: 'onBlur',
        resolver: standardSchemaResolver(insertCustomerSchema),
        defaultValues,
    })

    useEffect(() => {
        console.log("emptyValues:", emptyValues)
        form.reset(hasCustomerId ? defaultValues : emptyValues)
    }, [searchParams.get("customerId")]) // eslint-disable-line react-hooks/exhaustive-deps


    const {
        execute: executeSave,
        isPending: isSaving,
        reset: resetSaveAction,
        result: saveResult,
    } = useAction(saveCustomerAction, {
        onSuccess: ({ data }) => {
            // console.log(data)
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

    async function submitForm(data: insertCustomerSchemaType) {
        console.log(data)
        // add customer to database
        executeSave({ ...data })
    }


    return (
        <div className="flex flex-col gap-1 sm:px-8">
            <DisplayServerActionResponse result={saveResult} />
            <div>
                <h2 className="font-bold text-2xl">
                    {customer?.id ? `Edit Customer #${customer.id}` : "New Customer Form"}
                </h2>
            </div>
            <Form {...form}>
                {/* "handleSubmit" will validate your inputs before invoking "submitForm" */}
                <form
                    onSubmit={form.handleSubmit(submitForm)}
                    className="flex flex-col md:flex-row gap-4 md:gap-8"
                >
                    <div className="flex flex-col gap-4 w-full max-w-xs">

                        <InputWithLabel<insertCustomerSchemaType>
                            fieldTitle="First Name"
                            nameInSchema="firstName"
                        />

                        <InputWithLabel<insertCustomerSchemaType>
                            fieldTitle="Last Name"
                            nameInSchema="lastName"
                        />

                        <InputWithLabel<insertCustomerSchemaType>
                            fieldTitle="Phone"
                            nameInSchema="phone"
                        />

                        <InputWithLabel<insertCustomerSchemaType>
                            fieldTitle="Email"
                            nameInSchema="email"
                        />

                        <TextAreaWithLabel<insertCustomerSchemaType>
                            fieldTitle="Notes"
                            nameInSchema="notes"
                            className="h-40"
                            placeholder="Enter notes here..."
                            rows={4}
                        />


                    </div>

                    <div className="flex flex-col gap-4 w-full max-w-xs">
                        <SelectWithLabel<insertCustomerSchemaType>
                            fieldTitle="Country"
                            nameInSchema="country"
                            data={countryStateData}
                        />

                        {/* <SelectWithLabel<insertCustomerSchemaType>
                            fieldTitle="State"
                            nameInSchema="state"
                            data={countryStateData}
                        /> */}

                        <InputWithLabel<insertCustomerSchemaType>
                            fieldTitle="City"
                            nameInSchema="city"
                        />

                        <InputWithLabel<insertCustomerSchemaType>
                            fieldTitle="Zip"
                            nameInSchema="zip"
                        />

                        <InputWithLabel<insertCustomerSchemaType>
                            fieldTitle="Address 1"
                            nameInSchema="address1"
                        />

                        <InputWithLabel<insertCustomerSchemaType>
                            fieldTitle="Address 2"
                            nameInSchema="address2"
                        />

                        {/* TODO: add a checkbox to toggle the active status of the customer */}
                        {isManager && customer?.id ? (
                            <CheckBoxWithLabel<insertCustomerSchemaType>
                                fieldTitle="Active"
                                nameInSchema="active"
                                message="Yes"
                            />
                        ) : null}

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
                    </div>

                    {/* <p>{JSON.stringify(form.getValues())}</p> */}

                    {/* <Button type="submit">Submit</Button> */}
                </form>
            </Form>
        </div >
    )
}