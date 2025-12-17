import { readConfig } from "../config/config.ts";
import { getUsers } from "../db/queries/users.ts";

export async function users() {
  const users = await getUsers();
  const config = readConfig();

  for (const user of users) {
    console.log(
      `${
        user.name === config.currentUserName
          ? `* ${user.name} (current)`
          : `* ${user.name}`
      }`
    );
  }
}
