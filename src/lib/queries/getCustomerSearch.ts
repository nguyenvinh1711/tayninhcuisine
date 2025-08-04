import { db } from "@/db"
import { customers } from "@/db/schema"
import { or, ilike, sql } from "drizzle-orm"

export async function getCustomerSearch(searchText: string) {
    const results = await db.select()
        .from(customers)
        .where(or(
            ilike(customers.email, `%${searchText}%`),
            ilike(customers.phone, `%${searchText}%`),
            // ilike(customers.firstName, `%${searchText}%`),
            // ilike(customers.lastName, `%${searchText}%`),
            ilike(customers.city, `%${searchText}%`),
            ilike(customers.zip, `%${searchText}%`),
            ilike(customers.address1, `%${searchText}%`),
            ilike(customers.address2, `%${searchText}%`),
            // ilike(customers.notes, `%${searchText}%`),
            sql`lower(concat(${customers.firstName}, ' ', ${customers.lastName}))
                like ${`${searchText.toLowerCase().replace(' ', '%')}%`}`,
        ))
        .orderBy(customers.lastName)

    return results
}