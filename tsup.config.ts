import { defineConfig } from 'tsup'

export default defineConfig({
	entry: ['src/index.ts'],
	format: ['esm'],
	target: 'es2022',
	platform: 'node',
	outDir: 'dist',
	clean: true,
	// Keep these as external to avoid bundling issues with dynamic require
	external: ['inquirer', 'chalk', 'ora'],
	// Smaller, safer output for CLIs
	splitting: false,
	shims: false,
})
