import path from "node:path"
import fs from "fs-extra"
import { execa } from "execa"
import { fileURLToPath } from "node:url"

const ROOT = process.cwd()

function isNestProject() {
  return fs.existsSync(path.join(ROOT, "src", "main.ts"))
}

async function addDeps(deps: string[]) {
  // use pnpm if available, fallback to npm
  const usePnpm = fs.existsSync(path.join(ROOT, "pnpm-lock.yaml"))
  const cmd = usePnpm ? "pnpm" : "npm"
  const args = usePnpm ? ["add", ...deps] : ["i", ...deps]
  await execa(cmd, args, { cwd: ROOT, stdio: "inherit" })
}

function updateAppModule(db: string) {
  const appModulePath = path.join(ROOT, "src", "app.module.ts")
  
  if (!fs.existsSync(appModulePath)) {
    console.warn("⚠️  src/app.module.ts not found. Please update it manually.")
    return
  }

  let content = fs.readFileSync(appModulePath, "utf-8")

  // Add DatabaseModule import if not already present
  if (!content.includes("DatabaseModule")) {
    const importLine = `import { DatabaseModule } from "./database/database.module.js"`
    const lastImport = content.lastIndexOf('import ')
    const endOfLastImport = content.indexOf('\n', lastImport) + 1
    content = content.slice(0, endOfLastImport) + importLine + '\n' + content.slice(endOfLastImport)
  }

  // Add DatabaseModule to imports array if not already present
  if (!content.includes("DatabaseModule") || !content.includes("imports: [")) {
    content = content.replace(
      /@Module\(\{[^}]*imports:\s*\[/,
      (match) => {
        if (!match.includes("DatabaseModule")) {
          return match + '\n    DatabaseModule,'
        }
        return match
      }
    )
  } else if (!content.includes("imports: [") || !content.match(/imports:\s*\[\s*DatabaseModule/)) {
    // If imports array exists but DatabaseModule is not there, add it
    content = content.replace(
      /imports:\s*\[/,
      "imports: [\n    DatabaseModule,"
    )
  }

  fs.writeFileSync(appModulePath, content, "utf-8")
  console.log("✅ Updated app.module.ts with DatabaseModule")
}

export async function setup(db: string) {
  if (!isNestProject()) {
    console.error("❌ Not a Nest project. I can't find src/main.ts")
    process.exit(1)
  }

  const __dirname = path.dirname(fileURLToPath(import.meta.url))
  // After bundling, this file lives in dist/, and templates are copied to dist/templates
  const templateDir = path.join(__dirname, "templates", db)

  if (!fs.existsSync(templateDir)) {
    console.error(`❌ Unknown db "${db}". Use postgres or mongodb.`)
    process.exit(1)
  }

  // 1) Copy template files into user's project
  await fs.copy(templateDir, ROOT, { overwrite: true })
  console.log(`✅ Copied ${db} template files`)

  // 2) Update app.module.ts with DatabaseModule import
  updateAppModule(db)

  // 3) Install deps
  console.log("\n📦 Installing dependencies...")
  if (db === "postgres") {
    await addDeps(["@nestjs/config", "@nestjs/typeorm", "typeorm", "pg"])
  }
  if (db === "mongodb") {
    await addDeps(["@nestjs/config", "mongoose", "@nestjs/mongoose"])
  }

  console.log("\n✅ Database setup complete!")
  console.log(`📝 Configuration file: src/config/database.ts`)
  console.log(`📦 Database module: src/database/database.module.ts`)
  console.log(`⚙️  Remember to add DATABASE_URL or MONGODB_URI to your .env file`)
}
