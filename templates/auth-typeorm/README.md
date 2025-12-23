# Auth Module with TypeORM

This authentication module provides complete user authentication with TypeORM (SQL databases).

## Features

- ✅ Sign Up (User Registration)
- ✅ Sign In (Login)
- ✅ JWT Authentication
- ✅ Forgot Password
- ✅ Reset Password
- ✅ Change Password
- ✅ Get User Profile
- ✅ Logout
- ✅ Password Hashing with bcrypt
- ✅ Email notifications (template ready)

## Required Dependencies

Install these packages in your NestJS project:

```bash
npm install @nestjs/typeorm typeorm @nestjs/jwt @nestjs/passport passport passport-jwt bcrypt class-validator class-transformer
npm install --save-dev @types/passport-jwt @types/bcrypt
```

## Database Configuration

Add TypeORM configuration to your `app.module.ts`:

```typescript
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres', // or 'mysql', 'mariadb', 'sqlite', etc.
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // set to false in production
    }),
    AuthModule,
  ],
})
export class AppModule {}
```

## Environment Variables

Add to your `.env` file:

```env
JWT_SECRET=your-super-secret-jwt-key
FRONTEND_URL=http://localhost:3000

DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=password
DB_NAME=your_database
```

## API Endpoints

### POST /auth/signup
Register a new user
```json
{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}
```

### POST /auth/signin
Login user
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

### POST /auth/forgot-password
Request password reset
```json
{
  "email": "user@example.com"
}
```

### POST /auth/reset-password
Reset password with token
```json
{
  "token": "reset-token-from-email",
  "newPassword": "newpassword123"
}
```

### PATCH /auth/change-password
Change password (requires authentication)
```json
{
  "currentPassword": "oldpassword123",
  "newPassword": "newpassword123"
}
```

### GET /auth/profile
Get current user profile (requires authentication)

### POST /auth/logout
Logout user (requires authentication)

## Usage in Other Modules

Import and use the JwtAuthGuard:

```typescript
import { JwtAuthGuard } from './auth/guards/jwt-auth.guard';

@Controller('protected')
export class ProtectedController {
  @UseGuards(JwtAuthGuard)
  @Get()
  protectedRoute(@Request() req) {
    return { user: req.user };
  }
}
```
