# nest-quick - NestJS Database Setup CLI

A shadcn-ui style CLI tool to quickly set up database configuration in NestJS projects.

## Installation

```bash
npm install -g nest-quick
# or
pnpm add -g nest-quick
```

## Usage

In your NestJS project root directory, run:

```bash
npx nest-quick setup postgres
# or
npx nest-quick setup mongodb
```

### What it does:

1. ✅ Copies database configuration files to your project
2. ✅ Creates `src/database/database.module.ts`
3. ✅ Creates `src/config/` directory with configuration
4. ✅ Updates `app.module.ts` with `DatabaseModule` import
5. ✅ Installs required dependencies
6. ✅ Generates `.env.example` file

## PostgreSQL Setup

```bash
npx nest-quick setup postgres
```

### Created files:
- `src/database/database.module.ts` - TypeORM database configuration
- `src/config/configuration.ts` - Database config factory
- `.env.example` - Environment variables template

### Installed packages:
- `@nestjs/config`
- `@nestjs/typeorm`
- `typeorm`
- `pg`

### Environment variables (.env):
```
DATABASE_URL=postgresql://postgres:password@localhost:5432/nestjs_db
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=password
DB_NAME=nestjs_db
NODE_ENV=development
```

## MongoDB Setup

```bash
npx nest-quick setup mongodb
```

### Created files:
- `src/database/database.module.ts` - Mongoose database configuration
- `src/config/configuration.ts` - Database config factory
- `.env.example` - Environment variables template

### Installed packages:
- `@nestjs/config`
- `mongoose`
- `@nestjs/mongoose`

### Environment variables (.env):
```
MONGODB_URI=mongodb://localhost:27017/nestjs_db
NODE_ENV=development
```

## Next Steps

1. Copy `.env.example` to `.env` and update with your actual database credentials
2. Create your database
3. Start building your features!

## Features

- 🚀 Fast and simple setup
- 📁 Automatic file generation
- 🔧 Auto-updates AppModule
- 📦 Installs all dependencies
- 🔄 Works with both npm and pnpm
