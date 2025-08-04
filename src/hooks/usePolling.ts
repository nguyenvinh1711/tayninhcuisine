import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function usePolling(interval: number = 60000, searchParam: string | null) {
    const router = useRouter();

    useEffect(() => {
        const intervalId = setInterval(() => {
            console.log("polling", searchParam)
            if (!searchParam) {
                console.log("refreshing data")
                router.refresh()
                // router.push(`/customers?searchText=${searchParam}`)
            }
        }, interval);

        return () => clearInterval(intervalId);
    }, [searchParam, interval]); // eslint-disable-line react-hooks/exhaustive-deps
}