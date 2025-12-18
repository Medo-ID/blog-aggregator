import { eq, desc } from "drizzle-orm";
import { db } from "../db.ts";
import { feedFollows, feeds, posts } from "../schema.ts";
import type { NewPost } from "../../types/types.ts";

export async function createPost(feedId: string, newPost: NewPost) {
  const { url, title, description, publishedAt } = newPost;

  // Check if post with this URL already exists
  const existingPost = await db
    .select()
    .from(posts)
    .where(eq(posts.url, url))
    .limit(1);

  if (existingPost.length > 0) {
    return existingPost[0];
  }

  const [post] = await db
    .insert(posts)
    .values({ feedId, title, url, description, publishedAt })
    .returning();
  return post;
}

export async function getPostsForUser(userId: string, limit: number) {
  const result = await db
    .select({
      id: posts.id,
      feedName: feeds.name,
      title: posts.title,
      url: posts.url,
      description: posts.description,
      publishedAt: posts.publishedAt,
      createdAt: posts.createdAt,
      updatedAt: posts.updatedAt,
    })
    .from(posts)
    .innerJoin(feedFollows, eq(posts.feedId, feedFollows.feedId))
    .innerJoin(feeds, eq(posts.feedId, feeds.id))
    .where(eq(feedFollows.userId, userId))
    .orderBy(desc(posts.publishedAt))
    .limit(limit);

  return result;
}
