import { getNextFeedToFetch, markFeedFetched } from "../db/queries/feeds.ts";
import { createPost } from "../db/queries/posts.ts";
import { fetchFeed } from "../services/feedApi.ts";
import type { NewPost } from "../types/types.ts";

export async function agg(cmdName: string, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error(
      `usage => ${cmdName} <time_between_reqs (e.g: 1s, 1m, 1h)>`
    );
  }
  const timeBetweenReqs = args[0];
  const time = parseDuration(timeBetweenReqs);
  console.log(`Collecting feeds every ${formatDuration(time)}`);

  await scrapeFeeds().catch((e: unknown) =>
    console.error((e as Error).message)
  );

  const intervalID = setInterval(async () => {
    await scrapeFeeds().catch((e: unknown) =>
      console.error((e as Error).message)
    );
  }, time);

  await new Promise<void>((resolve) => {
    process.on("SIGINT", () => {
      console.log("Shutting down feed aggregator...");
      clearInterval(intervalID);
      resolve();
    });
  });
}

async function scrapeFeeds() {
  const feed = await getNextFeedToFetch();
  if (!feed) {
    console.log("No feed to fetch");
    return;
  }

  if (!(await markFeedFetched(feed.id))) {
    console.log("Failed to mark feed as fetched");
    return;
  }

  const feedItems = await fetchFeed(feed.url);
  const items = feedItems.channel.item;
  if (items.length === 0) {
    console.log("No items in fetched feed");
    return;
  }

  for (const item of feedItems.channel.item) {
    const post: NewPost = {
      url: item.link,
      title: item.title,
      description: item.description,
      publishedAt: new Date(item.pubDate),
    };
    const res = await createPost(feed.id, post);
    if (!res) {
      console.log(`* Post title: ${item.title} has not been created!`);
      continue;
    } else {
      console.log(`* Post title: ${item.title} has been created!`);
    }
  }
}

function parseDuration(durationStr: string) {
  const regex = /^(\d+)(ms|s|m|h)$/;
  const match = durationStr.match(regex);
  if (!match) {
    throw new Error(`Invalid duration format: ${durationStr}`);
  }

  const duration = Number(match[1]);
  const unit = match[2] as "ms" | "s" | "m" | "h";
  const multipliers = {
    ms: 1,
    s: 1000,
    m: 1000 * 60,
    h: 1000 * 60 * 60,
  };

  return duration * multipliers[unit];
}

function formatDuration(milliseconds: number): string {
  const hours = Math.floor(milliseconds / (1000 * 60 * 60));
  const minutes = Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((milliseconds % (1000 * 60)) / 1000);
  const ms = milliseconds % 1000;

  const parts = [];
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0) parts.push(`${minutes}m`);
  if (seconds > 0) parts.push(`${seconds}s`);
  if (ms > 0 && parts.length === 0) parts.push(`${ms}ms`);

  return parts.join("") || "0ms";
}
