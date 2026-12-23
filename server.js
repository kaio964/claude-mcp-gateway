import { spawn } from "node:child_process";

const port = process.env.PORT || "8931";

const child = spawn(
  "npx",
  [
    "@playwright/mcp@latest",
    "--headless",
    "--host=0.0.0.0",
    `--port=${port}`
  ],
  {
    stdio: "inherit"
  }
);

child.on("error", (error) => {
  console.error("Erro ao iniciar:", error);
  process.exit(1);
});

child.on("exit", (code) => {
  process.exit(code ?? 1);
});
