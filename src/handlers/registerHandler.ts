import { setUser } from "../config/config.js";
import { createUser, getUserByName } from "../db/queries/users.js";

export async function registerHandler(name: string) {
  if (!name) {
    console.log("name is required to register!");
    process.exit(1);
  }
  try {
    const isExists = await getUserByName(name);
    if (isExists) {
      console.log("user already exists");
      process.exit(1);
    }
    const user = await createUser(name);
    setUser(user.name);
    console.log("User created!");
    console.log(user);
  } catch (e) {
    throw new Error("Error registering user", e as Error);
  }
}
