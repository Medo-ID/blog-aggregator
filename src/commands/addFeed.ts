import { readConfig } from "../config/config.ts";
import { createFeedFollow } from "../db/queries/feedFollows.ts";
import { createFeed } from "../db/queries/feeds.ts";
import { getUserByName } from "../db/queries/users.ts";
import type { Feed, User } from "../db/schema.ts";

export async function addFeed(cmdName: string, user: User, ...args: string[]) {
  if (args.length !== 2) {
    throw new Error(`usage: ${cmdName} <feed_name> <url>`);
  }

  const feedName = args[0];
  const url = args[1];

  const feed = await createFeed(feedName, url, user.id);
  if (!feed) {
    throw new Error(`Failed to create feed`);
  }

  await createFeedFollow(user.id, feed.id);

  console.log("Feed created successfully:");
  printFeed(feed, user);
}

function printFeed(feed: Feed, user: User) {
  console.log(`* ID     : ${feed.id}`);
  console.log(`* Created: ${feed.createdAt.toDateString()}`);
  console.log(`* Updated: ${feed.updatedAt.toDateString()}`);
  console.log(`* name   : ${feed.name}`);
  console.log(`* URL    : ${feed.url}`);
  console.log(`* User   : ${user.name}`);
  console.log();
}
