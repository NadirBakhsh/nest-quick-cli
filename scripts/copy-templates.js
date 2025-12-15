import path from "node:path"
import { fileURLToPath } from "node:url"
import fs from "fs-extra"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, "..")
const srcTemplates = path.join(root, "src", "templates")
const distTemplates = path.join(root, "dist", "templates")

await fs.copy(srcTemplates, distTemplates, { overwrite: true })
console.log("✅ Copied templates to dist")
