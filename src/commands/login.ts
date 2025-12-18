import { setUser } from "../config/config.ts";
import { getUserByName } from "../db/queries/users.ts";

export async function login(cmdName: string, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error(`usage => ${cmdName} <name>`);
  }
  const name = args[0];
  const user = await getUserByName(name);

  if (!user) {
    throw new Error("User not exist. You need to register first!");
  }

  setUser(user.name);
  console.log(`User switched!`);
}
