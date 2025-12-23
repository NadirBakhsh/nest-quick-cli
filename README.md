+# nest-quick-cli
+
+A powerful command-line interface (CLI) tool for rapidly scaffolding production-ready modules into NestJS projects. Get complete, battle-tested authentication, OAuth integrations, and more with a single command.
+
+## 🚀 What It Does
+
+`nest-quick-cli` eliminates repetitive boilerplate by providing pre-built, production-ready modules for common NestJS features. Instead of spending hours setting up authentication, OAuth, or other common patterns, add them to your project instantly with an interactive CLI.
+
+### ✨ Key Features
+
+- 🔐 **Complete Authentication** - Full auth system with signup, signin, forgot/reset password, JWT, and more
+- 📊 **Multiple Database Support** - Choose between TypeORM (SQL) or Mongoose (MongoDB)
+- 🌐 **OAuth Ready** - Google OAuth, Firebase Auth with pre-configured strategies
+- 🎨 **Interactive Selection** - Beautiful CLI prompts guide you through module selection
+- 📦 **Auto Dependency Install** - Automatically installs required npm packages
+- 🔧 **Production Ready** - All code follows NestJS best practices
+- 📖 **Comprehensive Docs** - Each template includes detailed setup instructions
+- ⚡ **Zero Config** - Works out of the box, customize as needed
+
+## 🎯 Available Modules
+
+### 🔐 Authentication Modules
+
+#### Authentication with TypeORM (SQL)
+- Complete user authentication for PostgreSQL, MySQL, MariaDB, SQLite
+- Email/password signup and signin
+- JWT token-based authentication
+- Password reset with email tokens
+- Change password for authenticated users
+- User profile management
+- Password hashing with bcrypt
+- Email service integration (template included)
+
+#### Authentication with Mongoose (MongoDB)
+- Same features as TypeORM version
+- Optimized for MongoDB with Mongoose ODM
+- Flexible schema design
+
+### 🌐 OAuth & Social Login
+
+#### Google OAuth 2.0
+- Complete Google Sign-In integration
+- Automatic user creation/sync
+- JWT token generation
+- Profile data retrieval
+- Ready-to-use Passport strategies
+
+#### Firebase Authentication
+- Firebase Admin SDK integration
+- Support for all Firebase auth providers:
+  - Google, Facebook, Twitter, GitHub
+  - Email/Password
+  - Phone authentication
+  - Anonymous auth
+- ID token verification
+- Custom JWT token generation
+
+## 📦 Installation
+
+### Install Globally
+
+```bash
+npm install -g nest-quick-cli
+```
+
+### Build from Source
+
+```bash
+git clone https://github.com/NadirBakhsh/nest-quick-cli.git
+cd nest-quick-cli
+npm install
+npm run build
+npm link
+```
+
+## 🎮 Usage
+
+### Interactive Mode (Recommended)
+
+Navigate to your NestJS project directory and run:
+
+```bash
+nest-quick add
+```
+
+The CLI will guide you through:
+1. **Module Category Selection** - Choose between Auth, OAuth, or Firebase
+2. **Database Type** (for auth) - Select SQL (TypeORM) or MongoDB (Mongoose)
+3. **Confirmation** - Review your selection
+4. **Dependency Installation** - Auto-install required packages
+
+### List Available Modules
+
+```bash
+nest-quick list
+```
+
+Shows all available templates with descriptions.
+
+### View Help
+
+```bash
+nest-quick --help
+nest-quick add --help
+```
+
+## 📸 Example Workflow
+
+```bash
+$ cd my-nestjs-project
+
+$ nest-quick add
+
+🚀 NestJS Quick CLI
+Add production-ready modules to your project
+
+? What type of module do you want to add? 
+  🔐 Authentication (Email/Password)
+  🌐 OAuth Integration (Google, GitHub)
+  🔥 Firebase Authentication
+
+? Which database are you using?
+  SQL (PostgreSQL, MySQL, MariaDB) - TypeORM
+  MongoDB - Mongoose
+
+📦 Selected Module:
+   Authentication (TypeORM - SQL)
+   Complete auth module with TypeORM for SQL databases
+
+? Do you want to proceed? Yes
+? Do you want to install required dependencies? Yes
+
+✓ Template files copied successfully
+✓ Dependencies installed
+✓ Dev dependencies installed
+
+✅ Module added successfully!
+
+📁 Location: /project/src/auth
+
+📖 Next Steps:
+   1. Check the README in auth/README.md
+   2. Configure environment variables
+   3. Import the module in your app.module.ts
+```
+
+## 🏗️ Project Structure (CLI Development)

```
nest-quick-cli/
├── src/
│   ├── index.ts              # Main CLI entry point with commander.js
│   └── ...
├── templates/                # Template storage directory
│   ├── auth-typeorm/         # TypeORM auth module
│   │   ├── auth.module.ts
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── entities/
│   │   ├── dto/
│   │   ├── guards/
│   │   ├── strategies/
│   │   ├── mail.service.ts
│   │   ├── README.md
│   │   └── template.json
│   ├── auth-mongoose/        # Mongoose auth module
│   ├── oauth-google/         # Google OAuth integration
│   └── firebase-auth/        # Firebase authentication
├── scripts/
│   └── copy-templates.js     # Build script to copy templates to dist
├── dist/                     # Build output (generated)
│   ├── index.js             # Compiled CLI
│   └── templates/           # Templates copied during build
├── package.json              # Project metadata and dependencies
├── tsconfig.json            # TypeScript configuration
└── tsup.config.ts           # Build configuration
```

## 🔧 Generated Module Structure

When you add an auth module, it creates:

```
src/auth/
├── auth.module.ts           # Module definition
├── auth.controller.ts       # API endpoints
├── auth.service.ts          # Business logic
├── entities/                # Database models
│   └── user.entity.ts
├── dto/                     # Data transfer objects
│   ├── signup.dto.ts
│   ├── signin.dto.ts
│   ├── forgot-password.dto.ts
│   ├── reset-password.dto.ts
│   └── change-password.dto.ts
├── guards/                  # Auth guards
│   └── jwt-auth.guard.ts
├── strategies/              # Passport strategies
│   └── jwt.strategy.ts
├── mail.service.ts          # Email service
└── README.md               # Module documentation
```

## ⚙️ Setup After Installation

### 1. Import Module

Add to your `app.module.ts`:

```typescript
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; // or MongooseModule
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    // Database configuration
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
    }),
    AuthModule,
  ],
})
export class AppModule {}
```

### 2. Environment Variables

Create/update `.env`:

```env
# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this
FRONTEND_URL=http://localhost:3000

# Database (TypeORM)
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=password
DB_NAME=your_database

# OR MongoDB (Mongoose)
MONGODB_URI=mongodb://localhost:27017/your_database

# For OAuth (if using Google OAuth)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=http://localhost:3000/auth/google/callback

# For Firebase (if using Firebase Auth)
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=your-client-email
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

### 3. API Endpoints

Auth module provides these endpoints:

- `POST /auth/signup` - Register new user
- `POST /auth/signin` - Login user
- `POST /auth/forgot-password` - Request password reset
- `POST /auth/reset-password` - Reset password with token
- `PATCH /auth/change-password` - Change password (authenticated)
- `GET /auth/profile` - Get user profile (authenticated)
- `POST /auth/logout` - Logout user (authenticated)

## 🛡️ Using Auth Guards

Protect your routes:

```typescript
import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard';

@Controller('users')
export class UsersController {
  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Request() req) {
    return { user: req.user };
  }
}
```

## 🛠️ Technology Stack

### CLI Tools
- **Commander.js** - Command-line framework
- **Inquirer.js** - Interactive prompts
- **Chalk** - Terminal colors
- **Ora** - Loading spinners
- **TypeScript** - Type-safe development
- **tsup** - Fast TypeScript bundler based on esbuild
- **fs-extra** - Enhanced file system operations with promises

### Generated Module Dependencies
- **@nestjs/jwt** - JWT authentication
- **@nestjs/passport** - Passport integration
- **passport-jwt** - JWT strategy
- **bcrypt** - Password hashing
- **class-validator** - DTO validation
- **TypeORM** or **Mongoose** - Database ORM/ODM

## 📋 Requirements

- Node.js (ES2022+ support)
- pnpm (v10.20.0 or compatible)

## 📄 License

ISC

## 🔨 Development Guide

Want to add your own templates or contribute?

### Adding a New Template

1. **Create Template Directory**
  ```bash
  mkdir templates/my-module
  ```

2. **Add Your Files**
  Create your NestJS module files (controllers, services, etc.)

3. **Create template.json**
  ```json
  {
    "dependencies": ["package1", "package2"],
    "devDependencies": ["@types/package1"],
    "category": "your-category"
  }
  ```

4. **Add README.md**
  Document setup instructions and usage

5. **Update CLI** ([src/index.ts](src/index.ts))
  Add your template to the `TEMPLATES` object:
  ```typescript
  const TEMPLATES = {
    "my-module": {
     name: "My Module",
     description: "Description here",
     category: "your-category",
     dbType: "any",
    },
  };
  ```

6. **Build and Test**
  ```bash
  npm run build
  npm link
  nest-quick add
  ```

### Development Workflow

```bash
# Install dependencies
npm install

# Watch mode (auto-rebuild)
npm run dev

# Build for production
npm run build

# Link locally for testing
npm link

# Test in a NestJS project
cd /path/to/test-project
nest-quick add
```

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

- 🐛 Report bugs
- 💡 Suggest new modules/features
- 📝 Improve documentation
- 🔧 Submit pull requests

See module-specific READMEs for detailed implementation notes.

## 🎯 Roadmap

Future modules planned:
- [ ] GitHub OAuth
- [ ] Email verification system
- [ ] Two-factor authentication (2FA)
- [ ] Role-based access control (RBAC)
- [ ] API rate limiting
- [ ] Logging module (Winston/Pino)
- [ ] File upload (S3/Cloudinary)
- [ ] Payment integration (Stripe)
- [ ] WebSocket module
- [ ] GraphQL setup
- [ ] Microservices patterns
- [ ] Docker configuration
- [ ] Testing setup (Jest/E2E)

## 💬 Support

- 📖 Documentation: Check template-specific READMEs
- 🐛 Issues: [GitHub Issues](https://github.com/NadirBakhsh/nest-quick-cli/issues)
- 💡 Discussions: [GitHub Discussions](https://github.com/NadirBakhsh/nest-quick-cli/discussions)

---

**Built with ❤️ for the NestJS community**
