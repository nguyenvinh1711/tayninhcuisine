"use client"

// The useRouter hook should be imported from next/navigation and not next/router when using the App Router
import { useFormStatus } from "react-dom"
import { LoaderCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SearchButton() {
    const status = useFormStatus()
    return (
        <Button
            type="submit"
            disabled={status.pending}
            className="w-20"
        >
            {status.pending ?
                <LoaderCircle className="animate-spin" />
                : "Search"}
        </Button>
    )
}