#!/usr/bin/env node
import { Command } from "commander"

const program = new Command()

program
  .name("hello-cli")
  .description("Simple hello CLI example")
  .version("1.0.0")

program
  .command("hello")
  .description("Print a friendly greeting")
  .option("-n, --name <name>", "Your name", "World")
  .action((opts) => {
    console.log(`Hello, ${opts.name}!`)
  })

program.parse(process.argv)
