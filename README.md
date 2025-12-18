# Blogator 📰

RSS feed aggregator CLI for collecting, organizing, and browsing feeds.

## Requirements

- Node.js v24+
- npm
- PostgreSQL v16+

## Setup

### 1. Install

```bash
git clone <repo-url>
cd blog-aggregator
npm install
```

### 2. Configure Database

Create `.gatorconfig.json` (better in your user root dir or you have to change the config.ts file):

```json
{
  "db_url": "postgres://user:password@localhost:5432/blogdb",
  "current_user_name": ""
}
```

### 3. Setup Database

```bash
npm run generate
npm run push
```

### 4. Install CLI Globally

```bash
npm link
```

This creates a global `blogator` command using:

- The shebang `#!/usr/bin/env node` in `src/index.ts`
- The `bin` field in `package.json` that points to `src/index.ts`

## Usage

```bash
blogator --help                     # Show help
blogator --version                  # Show version
blogator register                   # Create account
blogator login                      # Login
blogator addfeed "<name>" "<url>"   # Add RSS feed
blogator agg 5m                     # Start aggregator (fetch every 5 min)
blogator brows 10                   # Browse last 10 posts
blogator follow "<name>"            # Follow a feed
blogator following                  # List followed feeds
```

Or during development:

```bash
npm run start <command> [args]
```

## Development

### npm Scripts

```bash
npm run start              # Run CLI in dev mode
npm run generate          # Generate migrations
npm run push              # Push migrations to DB
```

### Add New Commands

1. Create `src/commands/mycommand.ts`:

```typescript
export async function mycommand(cmdName: string, ...args: string[]) {
  console.log("My command!");
}
```

2. Register in `src/index.ts`:

```typescript
import { mycommand } from "./commands/mycommand.ts";
registerCommand(commandsRegistry, "mycommand", mycommand);
```

**Note**: if it requires a user object, you must pass the command to the middleware: `isLoggedIn.ts`

### Project Structure

```
src/
├── commands/          # Commands
├── db/
│   ├── schema.ts      # Database schema
│   ├── queries/       # Query functions
│   └── migrations/    # Generated migrations
├── cli/               # Command handling
├── services/          # RSS API integration
├── middlewares/       # Auth, logging
├── config/            # Config helpers
├── types/             # TypeScript types
└── index.ts           # Entry point (executable)
```

## Tech Stack

TypeScript, Node.js, PostgreSQL, Drizzle ORM, fast-xml-parser
