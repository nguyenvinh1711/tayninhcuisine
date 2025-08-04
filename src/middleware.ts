import { withAuth } from "@kinde-oss/kinde-auth-nextjs/middleware"
import { NextRequest, NextResponse } from 'next/server'

export default withAuth(
    async function middleware(request: NextRequest) {
        // console.log("middleware called", request.headers.get("cookie"))
        // return NextResponse.redirect(new URL('/home', request.url))
    },
    {
        isReturnToCurrentPage: true,
    }
)

export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|auth|favicon.ico|robots.txt|images|login|$).*)',
    ],
}

// export function middleware(request: NextRequest) {
//     console.log("middleware called")
//     return NextResponse.redirect(new URL('/home', request.url))
// }

// See "Matching Paths" below to learn more
// export const config = {
//     matcher: '/about/:path*',
// }