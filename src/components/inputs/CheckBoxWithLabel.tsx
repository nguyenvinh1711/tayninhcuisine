"use client"

import { useFormContext } from "react-hook-form"
import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage
} from "@/components/ui/form"
import {
    Checkbox,
} from "@/components/ui/checkbox"

type Props<S> = {
    fieldTitle: string,
    nameInSchema: keyof S & string,
    message: string,
    disabled?: boolean
}

export function CheckBoxWithLabel<S>({
    fieldTitle, nameInSchema, message, disabled = false
}: Props<S>) {
    const form = useFormContext()

    return (
        <FormField
            control={form.control}
            name={nameInSchema}
            render={({ field }) => {
                // console.log("field", field)
                return (
                    <FormItem className="flex w-full items-center gap-2">
                        <FormLabel
                            className="text-base"
                            htmlFor={nameInSchema}
                        >{fieldTitle}</FormLabel>

                        <div className="flex items-center gap-2">
                            <FormControl>
                                <Checkbox
                                    id={nameInSchema}
                                    {...field}
                                    onCheckedChange={field.onChange}
                                    disabled={disabled}
                                    checked={field.value}
                                />
                            </FormControl>
                            {message}
                        </div>
                        {/* <FormDescription /> */}
                        <FormMessage />
                    </FormItem >
                )
            }
            }
        />
    )
}
