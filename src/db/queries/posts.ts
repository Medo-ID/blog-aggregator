import { eq, desc } from "drizzle-orm";
import { db } from "../db.ts";
import { feeds, posts } from "../schema.ts";
import type { NewPost } from "../../types/types.ts";

export async function createPost(feedId: string, newPost: NewPost) {
  const { url, title, description, publishedAt } = newPost;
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
    .innerJoin(feeds, eq(posts.feedId, feeds.id))
    .where(eq(feeds.userId, userId))
    .orderBy(desc(posts.publishedAt))
    .limit(limit);

  return result;
}
