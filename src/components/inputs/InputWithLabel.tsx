"use client"

import { useFormContext } from "react-hook-form"
import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { InputHTMLAttributes } from "react"

type Props<S> = {
    fieldTitle: string,
    nameInSchema: keyof S & string,
    className?: string,
} & InputHTMLAttributes<HTMLInputElement>

export function InputWithLabel<S>({
    fieldTitle, nameInSchema, className, ...props
}: Props<S>) {
    // console.log("InputWithLabel props: ", props)
    const form = useFormContext()

    return (
        <FormField
            control={form.control}
            name={nameInSchema}
            render={({ field }) => (
                <>
                    {/* {JSON.stringify(field)} */}
                    <FormItem>
                        <FormLabel
                            className="text-base"
                            htmlFor={nameInSchema}
                        >{fieldTitle}</FormLabel>

                        <FormControl>
                            <Input
                                id={nameInSchema}
                                className={`w-full max-w-xs disabled:opacity-75 disabled:text-blue-500 dark:disabled:text-green-500 ${className}`}
                                {...props}
                                {...field}
                            />
                        </FormControl>
                        {/* <FormDescription /> */}
                        <FormMessage />
                    </FormItem>
                </>
            )}
        />
    )
}


// import { zodResolver } from "@hookform/resolvers/zod"
// import { z } from "zod"

// interface InputWithLabelProps {
//     label: string
//     name: string
//     type: string
//     placeholder: string
// }