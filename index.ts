import concurrently from "concurrently";

concurrently([
  {
    name: "server",
    command: "bun start:dev",
    prefixColor: "green",
    cwd: "packages/server",
  },
  {
    name: "client",
    command: "bun run dev",
    prefixColor: "blue",
    cwd: "packages/client",
  },
]);
