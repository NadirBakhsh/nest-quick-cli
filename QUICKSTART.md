# Quick Start Guide

## Installation

```bash
npm install -g nest-quick-cli
```

## Basic Usage

### 1. Navigate to Your NestJS Project

```bash
cd my-nestjs-project
```

### 2. Run the CLI

```bash
nest-quick add
```

### 3. Follow the Prompts

The interactive CLI will guide you through:

**Step 1: Choose Module Type**
- 🔐 Authentication (Email/Password)
- 🌐 OAuth Integration
- 🔥 Firebase Authentication

**Step 2: Select Database (for auth)**
- SQL (TypeORM) - for PostgreSQL, MySQL, MariaDB, SQLite
- MongoDB (Mongoose)

**Step 3: Confirm Selection**

**Step 4: Auto-install Dependencies**

## Example: Adding Authentication

```bash
$ nest-quick add

? What type of module do you want to add?
→ 🔐 Authentication (Email/Password)

? Which database are you using?
→ SQL (PostgreSQL, MySQL, MariaDB) - TypeORM

? Do you want to proceed? Yes
? Do you want to install required dependencies? Yes

✓ Template files copied successfully
✓ Dependencies installed
✅ Module added successfully!
```

## Post-Installation Steps

### 1. Configure Environment Variables

Create/update `.env`:

```env
JWT_SECRET=your-secret-key-change-this-in-production
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=password
DB_NAME=your_database
```

### 2. Import Module in App Module

```typescript
// app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // disable in production
    }),
    AuthModule,
  ],
})
export class AppModule {}
```

### 3. Start Your Application

```bash
npm run start:dev
```

### 4. Test the Endpoints

**Sign Up:**
```bash
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

**Sign In:**
```bash
curl -X POST http://localhost:3000/auth/signin \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

**Get Profile (with token):**
```bash
curl -X GET http://localhost:3000/auth/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Available Commands

```bash
# Interactive module addition
nest-quick add

# List all available modules
nest-quick list

# Show help
nest-quick --help
```

## Modules Overview

### Authentication Modules

**TypeORM (SQL Databases)**
- PostgreSQL, MySQL, MariaDB, SQLite
- Complete auth with JWT
- Password reset via email
- Profile management

**Mongoose (MongoDB)**
- MongoDB with Mongoose ODM
- Same features as TypeORM
- Flexible schema design

### OAuth Modules

**Google OAuth**
- One-click Google Sign-In
- Auto user creation
- JWT token generation

### Firebase Module

**Firebase Authentication**
- All Firebase auth providers
- ID token verification
- Firebase Admin SDK

## Troubleshooting

### Dependencies Not Installing

If auto-install fails, install manually:

```bash
# For TypeORM Auth
npm install @nestjs/typeorm typeorm @nestjs/jwt @nestjs/passport passport passport-jwt bcrypt class-validator class-transformer
npm install --save-dev @types/passport-jwt @types/bcrypt

# For Mongoose Auth
npm install @nestjs/mongoose mongoose @nestjs/jwt @nestjs/passport passport passport-jwt bcrypt class-validator class-transformer
npm install --save-dev @types/passport-jwt @types/bcrypt

# For Google OAuth
npm install @nestjs/passport passport passport-google-oauth20 @nestjs/jwt
npm install --save-dev @types/passport-google-oauth20

# For Firebase Auth
npm install firebase-admin @nestjs/jwt class-validator class-transformer
```

### Module Already Exists

The CLI will prompt you to overwrite if a module already exists in the target directory.

### Database Connection Issues

Make sure:
1. Database server is running
2. Environment variables are correct
3. User has proper permissions
4. Database exists

## Next Steps

1. **Read Module README** - Each template includes detailed documentation
2. **Customize** - Modify the generated code to fit your needs
3. **Add More Modules** - Run `nest-quick add` again for additional features
4. **Deploy** - Remember to use strong secrets in production

## Support

- 📖 Full Documentation: [README.md](README.md)
- 🐛 Report Issues: GitHub Issues
- 💡 Feature Requests: GitHub Discussions

---

Happy coding! 🚀
