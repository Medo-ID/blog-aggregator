import { truncateUsers } from "../db/queries/users.ts";

export async function reset() {
  await truncateUsers();
  console.log("Reset users successfully!");
}
