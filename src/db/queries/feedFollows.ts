import { and, eq } from "drizzle-orm";
import { db } from "../db.ts";
import { feedFollows, feeds, users } from "../schema.ts";

export async function createFeedFollow(userId: string, feedId: string) {
  const [row] = await db
    .insert(feedFollows)
    .values({ userId, feedId })
    .returning();

  if (!row.id) {
    throw new Error("Failed to follow");
  }

  const [result] = await db
    .select({
      id: feedFollows.id,
      userName: users.name,
      feedName: feeds.name,
      createdAt: feedFollows.createdAt,
      updatedAt: feedFollows.updatedAt,
    })
    .from(feedFollows)
    .innerJoin(users, eq(feedFollows.userId, users.id))
    .innerJoin(feeds, eq(feedFollows.feedId, feeds.id))
    .where(and(eq(feedFollows.id, row.id), eq(users.id, row.userId)));

  return result;
}

export async function getFeedFollowsForUser(userId: string) {
  return await db
    .select({
      feedName: feeds.name,
    })
    .from(feedFollows)
    .innerJoin(feeds, eq(feedFollows.feedId, feeds.id))
    .where(eq(feedFollows.userId, userId));
}

export async function deleteFeedFollow(userId: string, feedId: string) {
  const [result] = await db
    .delete(feedFollows)
    .where(and(eq(feedFollows.userId, userId), eq(feedFollows.feedId, feedId)))
    .returning();

  return result;
}
