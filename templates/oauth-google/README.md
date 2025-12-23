# Google OAuth Authentication

Complete Google OAuth 2.0 integration for NestJS.

## Features

- ✅ Google Sign In
- ✅ Automatic user creation
- ✅ JWT token generation
- ✅ Profile data retrieval

## Required Dependencies

```bash
npm install @nestjs/passport passport passport-google-oauth20 @nestjs/jwt
npm install --save-dev @types/passport-google-oauth20
```

## Google Console Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs:
   - `http://localhost:3000/auth/google/callback` (development)
   - `https://yourdomain.com/auth/google/callback` (production)

## Environment Variables

```env
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=http://localhost:3000/auth/google/callback
JWT_SECRET=your-jwt-secret
FRONTEND_URL=http://localhost:3000
```

## Usage

### Initiate Google Login
```
GET /auth/google
```

### Callback (handled automatically)
```
GET /auth/google/callback
```

User will be redirected to: `{FRONTEND_URL}/auth/callback?token={jwt_token}`

## Integration

You need to integrate this with your existing User model. Update `google-oauth.service.ts` to use your user repository.
