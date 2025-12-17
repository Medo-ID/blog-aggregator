import { readConfig } from "../config/config.ts";
import { createFeedFollow } from "../db/queries/feedFollows.ts";
import { getFeedByURL } from "../db/queries/feeds.ts";
import { getUserByName } from "../db/queries/users.ts";
import type { User } from "../db/schema.ts";

export async function follow(cmdName: string, user: User, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error(`usage => ${cmdName} <feed_url>`);
  }

  const feedURL = args[0];
  const feed = await getFeedByURL(feedURL);
  if (!feed) {
    throw new Error(`Feed not found: ${feedURL}`);
  }

  const feedFollow = await createFeedFollow(user.id, feed.id);
  if (!feedFollow) {
    throw new Error("Failed to follow the feed");
  }

  console.log(`Feed follow created:`);
  console.log(`* User : ${feedFollow.userName}`);
  console.log(`* Feed : ${feedFollow.feedName}`);
}
