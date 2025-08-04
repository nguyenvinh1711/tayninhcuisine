import { ModeToggle } from "@/components/utils/DarkModeButton"
import { HomeIcon, SquareMenu, UsersRound, LogOut, FileQuestion } from "lucide-react"
import NavButton from "@/components/NavButton"
import Link from "next/link"
import { LogoutLink, LoginLink } from "@kinde-oss/kinde-auth-nextjs/components";
import { Button } from "@/components/ui/button";
import Image from "next/image"
import { NavButtonMenu } from "@/components/NavButtonMenu"


const choices = [
    {
        title: "Home",
        href: "/home",
    },
]

export default function Header() {
    return (
        <header className="animate-slide bg-background h-12 p-2 border-b sticky top-0 z-20">
            <div className="flex items-center h-8 justify-between w-full">
                <div className="flex items-center gap-2">
                    {/* <NavButton href="/home" icon={HomeIcon} label="Home" /> */}

                    <Link href="/home" className="flex justify-center items-center gap-2 ml-0" title="Home">
                        <Image src="/icon.png" alt="Tay Ninh Cuisine Logo" width={56} height={56} className="p-2" />
                        <h1 className="hidden sm:block text-xl font-bold m-0">
                            Tay Ninh Cuisine
                        </h1>
                    </Link>
                </div>

                <div className="flex items-center gap-2">
                    <NavButton href="/orders" icon={SquareMenu} label="Orders" />
                    <NavButton href="/tickets" icon={FileQuestion} label="Tickets" />

                    {/* <NavButtonMenu icon={FileQuestion} label="Tickets" choices={[
                        { title: "Search Tickets", href: "/tickets" },
                        { title: "New Ticket", href: "/tickets/form" },
                    ]} /> */}
                    <NavButtonMenu icon={UsersRound} label="Customers" choices={[
                        { title: "Search Customers", href: "/customers" },
                        { title: "New Customer", href: "/customers/form" },
                        // { title: "Roles", href: "/roles" },
                        // { title: "Permissions", href: "/permissions" },
                        // { title: "Settings", href: "/settings" },
                        // { title: "Logout", href: "/logout" },
                    ]} />

                    <ModeToggle />

                    {/* You can use the asChild prop to make another component look like a button. Here's an example of a link that looks like a button. */}
                    <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Logout"
                        title="Logout"
                        className="rounded-full"
                        asChild
                    >
                        <LogoutLink>
                            <LogOut />
                        </LogoutLink>
                    </Button>
                </div>
            </div>
        </header>
    )
}