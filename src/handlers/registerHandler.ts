import { setUser } from "../config/config.js";
import { createUser, getUserByName } from "../db/queries/users.js";

export async function registerHandler(cmdName: string, ...args: string[]) {
  if (args.length !== 1) {
    throw new Error(`Usage: ${cmdName} <name>`);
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
