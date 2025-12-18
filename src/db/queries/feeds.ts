import { feeds, users } from "../schema.ts";
import { db } from "../db.ts";
import { eq, sql } from "drizzle-orm";

export async function createFeed(
  feedName: string,
  url: string,
  userId: string
) {
  const [feed] = await db
    .insert(feeds)
    .values({ name: feedName, url, userId })
    .returning();
  return feed;
}

export async function getFeeds() {
  const result = await db
    .select({
      id: feeds.id,
      name: feeds.name,
      url: feeds.url,
      userName: users.name,
      createdAt: feeds.createdAt,
      updatedAt: feeds.updatedAt,
    })
    .from(feeds)
    .leftJoin(users, eq(feeds.userId, users.id));

  return result;
}

export async function getFeedByName(feedName: string) {
  const [feed] = await db.select().from(feeds).where(eq(feeds.name, feedName));
  return feed;
}

export async function getFeedByURL(feedURL: string) {
  const [feed] = await db.select().from(feeds).where(eq(feeds.url, feedURL));
  return feed;
}

export async function getUserFeeds(userId: string) {
  return await db.select().from(feeds).where(eq(feeds.userId, userId));
}

export async function markFeedFetched(feedId: string) {
  const [updatedFeed] = await db
    .update(feeds)
    .set({ lastFetchedAt: new Date() })
    .where(eq(feeds.id, feedId))
    .returning();
  return updatedFeed;
}

export async function getNextFeedToFetch() {
  const [feed] = await db
    .select()
    .from(feeds)
    .orderBy(sql`${feeds.lastFetchedAt} NULLS FIRST`)
    .limit(1);
  return feed;
}
