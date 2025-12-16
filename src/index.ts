import { registerCommand, runCommand } from "./cli/commandActions.js";
import { readConfig } from "./config/config.js";
import { loginHandler } from "./handlers/loginHandler.js";
import { registerHandler } from "./handlers/registerHandler.js";
import { resetHandler } from "./handlers/resetHandler.js";
import { usersHandler } from "./handlers/usersHandler.js";
import { CommandsRegistry } from "./types/types.js";

async function main() {
  const cmdsRegistry: CommandsRegistry = {};

  registerCommand(cmdsRegistry, "login", loginHandler);
  registerCommand(cmdsRegistry, "register", registerHandler);
  registerCommand(cmdsRegistry, "reset", resetHandler);
  registerCommand(cmdsRegistry, "users", usersHandler);

  const cmd = process.argv[2];
  const name = process.argv[3];

  if (!cmd) {
    console.log("Not enough arguments were provided!");
    process.exit(1);
  }

  try {
    await runCommand(cmdsRegistry, cmd, name);
  } catch (e) {
    throw new Error("Unknow command!", e as Error);
  }

  const config = readConfig();
  process.exit(0);
}

main();
