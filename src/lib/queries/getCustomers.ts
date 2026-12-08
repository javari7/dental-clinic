import { asc } from "drizzle-orm"
import { db } from "@/db"
import { customers } from "@/db/schema"

export async function getCustomers() {
    return db.select()
        .from(customers)
        .orderBy(asc(customers.lastName), asc(customers.firstName))
}
