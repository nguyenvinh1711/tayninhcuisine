import Link from "next/link";
import { HomeIcon } from "lucide-react"
// import { SignInButton, SignInFallback } from "@/components/auth/sign-in-btn";
// import { Suspense } from "react";
// import { LoginLink } from "@kinde-oss/kinde-auth-nextjs/components"

export default function Home() {
    return (
        <div className="bg-black bg-(image:--home-background) bg-center bg-cover bg-no-repeat">

            <main className="flex flex-col items-center justify-center text-center max-w-5xl mx-auto h-dvh">

                <div className="flex flex-col gap-6 p-12 rounded-xl bg-black/80 w-4/5 sm:max-w-96 mx-auto text-white sm:text-2xl">
                    <h1 className="text-4xl font-bold">Tay Ninh Cuisine</h1>
                    <address>
                        171 Main Street <br />
                        Tay Ninh, Vietnam <br />
                        (84) 333 666 999
                    </address>
                    <p>
                        Open Daily: 9:00 - 18:00 <br />
                        <Link href="tel:+84333666999" className="text-red-600 hover:underline">Call Us Now</Link>
                    </p>
                </div>


                <Link href="/login" className="flex items-center gap-2 mt-2 text-2xl">
                    <HomeIcon /> Home
                </Link>

                {/* <LoginLink className="flex items-center gap-2">
                    <LogIn /> Login
                </LoginLink> */}
                {/* <Suspense fallback={<SignInFallback />}>
                    <SignInButton />
                </Suspense> */}
            </main>
        </div>
    )
}

