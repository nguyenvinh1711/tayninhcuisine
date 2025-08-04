// import { useContext } from "react"

// Template re-render every times
export default function RSLayout({
    children,
}: {
    children: React.ReactNode
}) {
    console.log("template re-render")
    return (
        <div className="animate-appear">
            {children}
        </div>
    )
}
