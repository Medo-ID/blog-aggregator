import type { CommandsRegistry } from "./types/types.ts";
import { registerCommand, runCommand } from "./cli/commandActions.ts";
import { login } from "./commands/login.ts";
import { register } from "./commands/register.ts";
import { reset } from "./commands/reset.ts";
import { users } from "./commands/users.ts";
import { agg } from "./commands/agg.ts";
import { addFeed } from "./commands/addFeed.ts";
import { feeds } from "./commands/feeds.ts";
import { follow } from "./commands/follow.ts";
import { following } from "./commands/following.ts";
import { isLoggedIn } from "./middlewares/logged-in.ts";
import { unfollow } from "./commands/unfollow.ts";
import { brows } from "./commands/brows.ts";

async function main() {
  const args = process.argv.slice(2);

  if (args.length < 1) {
    console.log("usage => cli <command> [args...]");
    process.exit(1);
  }

  const cmdName = args[0];
  const cmdArgs = args.slice(1);
  const commandsRegistry: CommandsRegistry = {};

  registerCommand(commandsRegistry, "login", login);
  registerCommand(commandsRegistry, "register", register);
  registerCommand(commandsRegistry, "reset", reset);
  registerCommand(commandsRegistry, "users", users);
  registerCommand(commandsRegistry, "agg", agg);
  registerCommand(commandsRegistry, "addfeed", isLoggedIn(addFeed));
  registerCommand(commandsRegistry, "feeds", feeds);
  registerCommand(commandsRegistry, "follow", isLoggedIn(follow));
  registerCommand(commandsRegistry, "following", isLoggedIn(following));
  registerCommand(commandsRegistry, "unfollow", isLoggedIn(unfollow));
  registerCommand(commandsRegistry, "brows", isLoggedIn(brows));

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
