import Link from 'next/link'
import Image from 'next/image'

export const metadata = {
    title: "Page Not Found",
}

export default function NotFound() {
    return (
        <div className='px-2 w-full m-auto'>
            <div className='flex flex-col items-center justify-center gap-4 h-full'>
                <h2 className='text-2xl font-bold'>Page Not Found</h2>
                <Image className='m-0 rounded-xl'
                    src="/images/404-error.png"
                    alt="Page Not Found" width={300} height={300}
                    sizes='300px'
                    priority={true}
                    title='Page Not Found'
                />
                <p className='text-sm text-gray-500'>Could not find requested resource</p>
                {/* <Link href="/home" className='text-sm text-blue-500'>Return Home</Link> */}
                <Link href="/tickets" className='hover:underline text-blue-500'>
                    <h3>Go Home</h3>
                </Link>
            </div>
        </div>
    )
}