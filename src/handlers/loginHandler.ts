import { setUser } from "../config/config.js";
import { getUserByName } from "../db/queries/users.js";

export async function loginHandler(cmdName: string, name: string) {
  try {
    const user = await getUserByName(name);
    if (!user) {
      console.log("You must be registered");
      process.exit(1);
    }
    setUser(user.name);
    console.log(`This name: ${user.name} has been set seccussfully!`);
  } catch (e) {
    throw new Error("Can't login user", e as Error);
  }
}
