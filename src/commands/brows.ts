import { getPostsForUser } from "../db/queries/posts.ts";
import type { User } from "../db/schema.ts";

export async function brows(cmdName: string, user: User, ...args: string[]) {
  let limit = 2;
  if (args.length === 1) {
    if (args[0].match(/^\d+$/)) {
      limit = Number(args[0]);
    } else {
      throw new Error(`usage => ${cmdName} <limit_number> (default: 2)`);
    }
  }

  const latestPosts = await getPostsForUser(user.id, limit);
  console.log(`Posts for you ${user.name} ...`);
  for (const post of latestPosts) {
    console.log(`* ID         : ${post.id}`);
    console.log(`* Feed Name  : ${post.feedName}`);
    console.log(`* URL        : ${post.url}`);
    console.log(`* Title      : ${post.title}`);
    console.log(`* Description: ${post.description}`);
    console.log(`* Published  : ${post.publishedAt.toDateString()}`);
    console.log(`* Created    : ${post.createdAt.toDateString()}`);
    console.log(`* Updated    : ${post.updatedAt.toDateString()}`);
    console.log();
  }
}
