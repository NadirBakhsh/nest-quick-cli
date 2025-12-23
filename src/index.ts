#!/usr/bin/env node
import chalk from 'chalk'
import { Command } from 'commander'
import fs from 'fs-extra'
import inquirer from 'inquirer'
import { execSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import ora from 'ora'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const program = new Command()
const TEMPLATES = {
	'auth-typeorm': {
		name: 'Authentication (TypeORM - SQL)',
		description:
			'Complete auth module with TypeORM for SQL databases (PostgreSQL, MySQL, etc.)',
		category: 'authentication',
		dbType: 'sql',
	},
	'auth-mongoose': {
		name: 'Authentication (Mongoose - MongoDB)',
		description: 'Complete auth module with Mongoose for MongoDB',
		category: 'authentication',
		dbType: 'nosql',
	},
	'oauth-google': {
		name: 'Google OAuth',
		description: 'Google OAuth 2.0 authentication integration',
		category: 'oauth',
		dbType: 'any',
	},
	'firebase-auth': {
		name: 'Firebase Authentication',
		description: 'Firebase Admin SDK authentication with all providers',
		category: 'firebase',
		dbType: 'any',
	},
}

program
	.name('nest-quick')
	.description(
		'A powerful CLI to add production-ready modules to NestJS projects'
	)
	.version('1.0.0')

program
	.command('add')
	.description('Add a module to your NestJS project (interactive)')
	.action(async () => {
		console.log(chalk.cyan.bold('\n🚀 NestJS Quick CLI\n'))
		console.log(chalk.gray('Add production-ready modules to your project\n'))

		try {
			// Step 1: Select category
			const { category } = await inquirer.prompt([
				{
					type: 'list',
					name: 'category',
					message: 'What type of module do you want to add?',
					choices: [
						{
							name: '🔐 Authentication (Email/Password)',
							value: 'authentication',
						},
						{ name: '🌐 OAuth Integration (Google, GitHub)', value: 'oauth' },
						{ name: '🔥 Firebase Authentication', value: 'firebase' },
					],
				},
			])

			// Step 2: Select specific template based on category
			let selectedTemplate: string

			if (category === 'authentication') {
				const { dbType } = await inquirer.prompt([
					{
						type: 'list',
						name: 'dbType',
						message: 'Which database are you using?',
						choices: [
							{
								name: 'SQL (PostgreSQL, MySQL, MariaDB) - TypeORM',
								value: 'auth-typeorm',
							},
							{ name: 'MongoDB - Mongoose', value: 'auth-mongoose' },
						],
					},
				])
				selectedTemplate = dbType
			} else if (category === 'oauth') {
				const { provider } = await inquirer.prompt([
					{
						type: 'list',
						name: 'provider',
						message: 'Which OAuth provider?',
						choices: [{ name: 'Google OAuth 2.0', value: 'oauth-google' }],
					},
				])
				selectedTemplate = provider
			} else {
				selectedTemplate = 'firebase-auth'
			}

			// Step 3: Confirmation
			const templateInfo = TEMPLATES[selectedTemplate as keyof typeof TEMPLATES]
			console.log(chalk.yellow('\n📦 Selected Module:'))
			console.log(chalk.white(`   ${templateInfo.name}`))
			console.log(chalk.gray(`   ${templateInfo.description}\n`))

			const { confirm } = await inquirer.prompt([
				{
					type: 'confirm',
					name: 'confirm',
					message: 'Do you want to proceed?',
					default: true,
				},
			])

			if (!confirm) {
				console.log(chalk.yellow('\n⚠️  Operation cancelled\n'))
				return
			}

			// Step 4: Install dependencies
			const { installDeps } = await inquirer.prompt([
				{
					type: 'confirm',
					name: 'installDeps',
					message: 'Do you want to install required dependencies?',
					default: true,
				},
			])

			await addTemplate(selectedTemplate, installDeps)
		} catch (error: any) {
			if (error.isTtyError || error.name === 'ExitPromptError') {
				console.log(chalk.yellow('\n⚠️  Operation cancelled\n'))
			} else {
				console.error(chalk.red('\n❌ Error:'), error.message)
			}
			process.exit(1)
		}
	})

program
	.command('list')
	.description('List all available templates')
	.action(() => {
		console.log(chalk.cyan.bold('\n📚 Available Templates\n'))

		const categories = {
			authentication: '🔐 Authentication',
			oauth: '🌐 OAuth Integration',
			firebase: '🔥 Firebase',
		}

		Object.entries(categories).forEach(([key, title]) => {
			console.log(chalk.yellow.bold(title))
			Object.entries(TEMPLATES)
				.filter(([_, tmpl]) => tmpl.category === key)
				.forEach(([id, tmpl]) => {
					console.log(chalk.white(`  • ${tmpl.name}`))
					console.log(chalk.gray(`    ${tmpl.description}`))
				})
			console.log()
		})
	})

async function addTemplate(templateName: string, installDeps: boolean) {
	const cwd = process.cwd()
	const templateDir = path.join(__dirname, 'templates', templateName)

	if (!(await fs.pathExists(templateDir))) {
		console.error(
			chalk.red('\n❌ Template not found. Please rebuild the CLI.\n')
		)
		process.exit(1)
	}

	// Determine target directory name
	const targetDirName = templateName.startsWith('auth-')
		? 'auth'
		: templateName.replace('oauth-', '').replace('-auth', '-auth')
	const targetDir = path.join(cwd, 'src', targetDirName)

	// Check if directory already exists
	if (await fs.pathExists(targetDir)) {
		const { overwrite } = await inquirer.prompt([
			{
				type: 'confirm',
				name: 'overwrite',
				message: `Directory ${targetDirName} already exists. Overwrite?`,
				default: false,
			},
		])

		if (!overwrite) {
			console.log(chalk.yellow('\n⚠️  Operation cancelled\n'))
			return
		}
	}

	// Copy template files
	const copySpinner = ora('Copying template files...').start()
	try {
		await fs.ensureDir(path.join(cwd, 'src'))
		await fs.copy(templateDir, targetDir, { overwrite: true })
		copySpinner.succeed(chalk.green('Template files copied successfully'))
	} catch (error: any) {
		copySpinner.fail(chalk.red('Failed to copy template files'))
		throw error
	}

	// Install dependencies
	if (installDeps) {
		const templateJsonPath = path.join(templateDir, 'template.json')
		if (await fs.pathExists(templateJsonPath)) {
			const templateConfig = await fs.readJson(templateJsonPath)
			const deps = templateConfig.dependencies || []
			const devDeps = templateConfig.devDependencies || []

			if (deps.length > 0) {
				const depsSpinner = ora('Installing dependencies...').start()
				try {
					execSync(`npm install ${deps.join(' ')}`, {
						cwd,
						stdio: 'ignore',
					})
					depsSpinner.succeed(chalk.green('Dependencies installed'))
				} catch (error) {
					depsSpinner.warn(
						chalk.yellow('Failed to install dependencies automatically')
					)
					console.log(chalk.gray('\nInstall manually with:'))
					console.log(chalk.white(`npm install ${deps.join(' ')}\n`))
				}
			}

			if (devDeps.length > 0) {
				const devDepsSpinner = ora('Installing dev dependencies...').start()
				try {
					execSync(`npm install --save-dev ${devDeps.join(' ')}`, {
						cwd,
						stdio: 'ignore',
					})
					devDepsSpinner.succeed(chalk.green('Dev dependencies installed'))
				} catch (error) {
					devDepsSpinner.warn(
						chalk.yellow('Failed to install dev dependencies automatically')
					)
					console.log(chalk.gray('\nInstall manually with:'))
					console.log(
						chalk.white(`npm install --save-dev ${devDeps.join(' ')}\n`)
					)
				}
			}
		}
	}

	// Show success message and next steps
	console.log(chalk.green.bold('\n✅ Module added successfully!\n'))
	console.log(chalk.cyan('📁 Location:'), chalk.white(targetDir))
	console.log(chalk.cyan('\n📖 Next Steps:'))
	console.log(
		chalk.white(`   1. Check the README in ${targetDirName}/README.md`)
	)
	console.log(chalk.white(`   2. Configure environment variables`))
	console.log(chalk.white(`   3. Import the module in your app.module.ts`))
	console.log(
		chalk.gray('\n   See the README for detailed setup instructions.\n')
	)
}

// Default: show help
if (process.argv.length === 2) {
	program.help()
}

program.parse(process.argv)
