#!/usr/bin/env node
import { Command } from "commander"

import path from "node:path"
import { fileURLToPath } from "node:url"
import fs from "fs-extra"

const program = new Command()

program
  .name("nest-quick")
  .description("A lightweight CLI to add templates to NestJS projects")
  .version("1.0.0")

program
  .command("add")
  .argument("<name>", "template name (hello)")
  .description("Add a template into the current Nest project")
  .action(async (name) => {
    if (name !== "hello") {
      console.error(`❌ Unknown template "${name}". Supported: hello`)
      process.exit(1)
    }

    const cwd = process.cwd()
    const targetDir = path.join(cwd, "src", "hello")
    const __dirname = path.dirname(fileURLToPath(import.meta.url))
    // templates are copied to dist/templates during build
    const templateDir = path.join(__dirname, "templates", "hello")

    if (!(await fs.pathExists(templateDir))) {
      console.error("❌ Template not found. Rebuild the CLI to include templates.")
      process.exit(1)
    }

    await fs.ensureDir(path.join(cwd, "src"))
    await fs.copy(templateDir, targetDir, { overwrite: true })
    console.log(`✅ Added hello template to ${targetDir}`)
  })

// Default: show help
program.action(() => {
  program.help()
})

program.parse(process.argv)
 
