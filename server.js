import { spawn } from "node:child_process";

const port = process.env.PORT || "8931";
const host = process.env.RENDER_EXTERNAL_HOSTNAME || "localhost";

const server = spawn("npx", [
  "@playwright/mcp@latest",
  "--headless",
  "--host=0.0.0.0",
  `--port=${port}`,
  `--allowed-hosts=${host}`
], {
  stdio: "inherit"
});

server.on("error", (error) => {
  console.error("Erro ao iniciar Playwright:", error);
  process.exit(1);
});

server.on("exit", (code) => {
  process.exit(code ?? 1);
});

process.on("SIGTERM", () => server.kill("SIGTERM"));
process.on("SIGINT", () => server.kill("SIGINT"));
