import { readConfig } from "../config/config.ts";
import { getFeedFollowsForUser } from "../db/queries/feedFollows.ts";
import { getUserByName } from "../db/queries/users.ts";
import type { User } from "../db/schema.ts";

export async function following(_: string, user: User) {
  const followedFeeds = await getFeedFollowsForUser(user.id);
  if (followedFeeds.length === 0) {
    console.log("No feed follows found for this user");
    return;
  }

  console.log(`%d feed follows for user %s:`, followedFeeds.length, user.id);
  for (const feed of followedFeeds) {
    console.log(`* ${feed.feedName}`);
  }
}
