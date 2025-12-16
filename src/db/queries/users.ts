import { eq, sql } from "drizzle-orm";
import { db } from "../db.js";
import { users } from "../schema.js";

export async function createUser(name: string) {
  const [user] = await db.insert(users).values({ name: name }).returning();
  return user;
}

export async function getUserByName(name: string) {
  const [user] = await db.select().from(users).where(eq(users.name, name));
  return user;
}

export async function getUsers() {
  return await db.select().from(users);
}

export async function truncateUsers() {
  await db.execute(sql`TRUNCATE ${users};`);
}
