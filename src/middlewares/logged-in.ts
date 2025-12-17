import { readConfig } from "../config/config.ts";
import { getUserByName } from "../db/queries/users.ts";
import type { CommandHandler, UserCommandHandler } from "../types/types.ts";

export function isLoggedIn(handler: UserCommandHandler): CommandHandler {
  return async (cmdName, ...args) => {
    const config = readConfig();
    const name = config.currentUserName;
    if (!name) {
      throw new Error("User not logged in");
    }

    const user = await getUserByName(name);
    if (!user) {
      throw new Error(`User ${config.currentUserName} not found`);
    }

    await handler(cmdName, user, ...args);
  };
}
