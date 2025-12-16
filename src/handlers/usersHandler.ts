import { readConfig } from "../config/config.js";
import { getUsers } from "../db/queries/users.js";

export async function usersHandler() {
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
