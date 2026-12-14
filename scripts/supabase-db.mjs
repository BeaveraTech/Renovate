import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const [environment, mode] = process.argv.slice(2);
const projectRefVariable = {
  dev: "SUPABASE_DEV_PROJECT_REF",
  prod: "SUPABASE_PROD_PROJECT_REF",
}[environment];

if (!projectRefVariable) {
  throw new Error("Specify a Supabase target: dev or prod.");
}

const projectRef = process.env[projectRefVariable];
if (!projectRef || !/^[a-z0-9-]+$/i.test(projectRef)) {
  throw new Error(`Set ${projectRefVariable} to the Supabase project reference.`);
}

const cliPath = fileURLToPath(
  new URL("../node_modules/supabase/dist/supabase.js", import.meta.url),
);
const run = (args) => {
  const result = spawnSync(process.execPath, [cliPath, ...args], { stdio: "inherit" });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
};

run(["link", "--project-ref", projectRef]);
run([
  "db",
  "push",
  "--remote",
  ...(mode === "--dry-run" ? ["--dry-run"] : environment === "dev" ? ["--yes"] : []),
]);
