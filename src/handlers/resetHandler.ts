import { truncateUsers } from "../db/queries/users.js";

export async function resetHandler() {
  await truncateUsers();
  console.log("Reset users successfully!");
}
