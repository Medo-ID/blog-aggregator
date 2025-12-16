import { registerCommand, runCommand } from "./cli/commandActions.js";
import { loginHandler } from "./handlers/loginHandler.js";
import { registerHandler } from "./handlers/registerHandler.js";
import { resetHandler } from "./handlers/resetHandler.js";
import { usersHandler } from "./handlers/usersHandler.js";
import { CommandsRegistry } from "./types/types.js";

async function main() {
  const args = process.argv.slice(2);

  if (args.length < 1) {
    console.log("usage: cli <command> [args...]");
    process.exit(1);
  }

  const cmdName = args[0];
  const cmdArgs = args.slice(1);
  const commandsRegistry: CommandsRegistry = {};

  registerCommand(commandsRegistry, "login", loginHandler);
  registerCommand(commandsRegistry, "register", registerHandler);
  registerCommand(commandsRegistry, "reset", resetHandler);
  registerCommand(commandsRegistry, "users", usersHandler);

  try {
    await runCommand(commandsRegistry, cmdName, ...cmdArgs);
  } catch (err) {
    if (err instanceof Error) {
      console.error(`Error running command ${cmdName}: ${err.message}`);
    } else {
      console.error(`Error running command ${cmdName}: ${err}`);
    }
    process.exit(1);
  }

  process.exit(0);
}

main();
