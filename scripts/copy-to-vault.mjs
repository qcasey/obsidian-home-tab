// Copies the built plugin into a local vault for testing.
// Set VAULT_PATH in the environment or in a .env file in the project root (not committed).
import { copyFile, mkdir, readFile } from "fs/promises";
import { existsSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const rootDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const envFile = join(rootDir, ".env");
if (existsSync(envFile)) process.loadEnvFile(envFile);

const vaultPath = process.env.VAULT_PATH;
if (!vaultPath) {
	console.error("VAULT_PATH is not set. Add VAULT_PATH=/path/to/your/vault to .env in the project root.");
	process.exit(1);
}

const manifest = JSON.parse(await readFile(join(rootDir, "manifest.json"), "utf8"));
const pluginDir = join(vaultPath, ".obsidian", "plugins", manifest.id);
await mkdir(pluginDir, { recursive: true });

const files = { "main.js": "main.js", "manifest.json": "manifest.json", "src/styles.css": "styles.css" };
for (const [source, target] of Object.entries(files)) {
	await copyFile(join(rootDir, source), join(pluginDir, target));
	console.log(`Copied ${source} -> ${join(pluginDir, target)}`);
}
