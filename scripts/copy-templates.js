import path from "node:path"
import { fileURLToPath } from "node:url"
import fs from "fs-extra"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, "..")
const srcDir = path.join(root, "templates")
const distDir = path.join(root, "dist", "templates")

if (await fs.pathExists(srcDir)) {
  await fs.copy(srcDir, distDir, { overwrite: true })
  console.log("✅ Copied templates to dist")
} else {
  console.log("⚠️ No templates directory to copy")
}
