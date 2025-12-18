import { setUser } from "../config/config.ts";
import { createUser, getUserByName } from "../db/queries/users.ts";

export async function register(cmdName: string, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error(`usage => ${cmdName} <name>`);
  }

  const name = args[0];
  const existUser = await getUserByName(name);

  if (existUser) {
    throw new Error(`${name} already exist`);
  }

  const user = await createUser(name);
  setUser(user.name);
  console.log("User created successfully!");
}
