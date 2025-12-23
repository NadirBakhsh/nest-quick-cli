# Auth Module with Mongoose

This authentication module provides complete user authentication with Mongoose (MongoDB).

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

```bash
npm install @nestjs/mongoose mongoose @nestjs/jwt @nestjs/passport passport passport-jwt bcrypt class-validator class-transformer
npm install --save-dev @types/passport-jwt @types/bcrypt
```

## Database Configuration

Add Mongoose configuration to your `app.module.ts`:

```typescript
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forRoot(process.env.MONGODB_URI),
    AuthModule,
  ],
})
export class AppModule {}
```

## Environment Variables

```env
JWT_SECRET=your-super-secret-jwt-key
FRONTEND_URL=http://localhost:3000
MONGODB_URI=mongodb://localhost:27017/your_database
```

## API Endpoints

Same as TypeORM version - see auth-typeorm/README.md for details.
