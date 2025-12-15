#!/usr/bin/env node
import { Command } from "commander"
import { setup } from "./commands/setup.js"

const program = new Command()

program
  .name("nest-quick")
  .description("NestJS quick project setup (postgres/mongodb)")
  .version("0.1.0")

program
  .command("setup")
  .argument("<db>", "postgres | mongodb")
  .action(async (db) => {
    await setup(db)
  })

program.parse(process.argv)
