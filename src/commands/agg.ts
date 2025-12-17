import { fetchFeed } from "../services/feedApi.ts";

export async function agg() {
  const feed = await fetchFeed("https://www.wagslane.dev/index.xml");
  console.log(JSON.stringify(feed, null, 2));
}
