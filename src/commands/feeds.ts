import { getFeeds } from "../db/queries/feeds.ts";

export async function feeds() {
  const feeds = await getFeeds();
  if (feeds.length === 0) {
    console.log(`No feeds found.`);
    return;
  }

  console.log(`Found %d feeds:\n`, feeds.length);
  for (const feed of feeds) {
    console.log(`* ID     : ${feed.id}`);
    console.log(`* Created: ${feed.createdAt.toDateString()}`);
    console.log(`* Updated: ${feed.updatedAt.toDateString()}`);
    console.log(`* name   : ${feed.name}`);
    console.log(`* URL    : ${feed.url}`);
    console.log(`* User   : ${feed.userName}`);
    console.log();
  }
}
