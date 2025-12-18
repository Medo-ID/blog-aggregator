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

  const posts = await getPostsForUser(user.id, limit);
  console.log(`Found ${posts.length} posts for user ${user.name}`);
  for (const post of posts) {
    console.log(`${post.publishedAt} from ${post.feedName}`);
    console.log(`--- ${post.title} ---`);
    console.log(`    ${post.description}`);
    console.log(`Link: ${post.url}`);
    console.log();
  }
}
