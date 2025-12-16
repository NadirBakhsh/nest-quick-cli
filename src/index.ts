#!/usr/bin/env node
import { Command } from "commander"

const program = new Command()

program
  .name("lightweight-cli")
  .description("Lightweight CLI starter")
  .version("1.0.0")

// Add your commands below. By default, show help when no command is provided.
program.action(() => {
  program.help()
})

program.parse(process.argv)
 
