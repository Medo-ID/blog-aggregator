import { setUser } from "../config/config.js";
import { getUserByName } from "../db/queries/users.js";

export async function loginHandler(cmdName: string, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error(`Usage: ${cmdName} <name>`);
  }
  const name = args[0];
  const user = await getUserByName(name);

  if (!user) {
    throw new Error("User not exist. You need to register first!");
  }

  setUser(name);
  console.log(`User switched!`);
}
