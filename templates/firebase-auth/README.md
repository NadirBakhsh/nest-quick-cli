# Firebase Authentication

Complete Firebase Authentication integration for NestJS with Admin SDK.

## Features

- ✅ Firebase ID Token verification
- ✅ Automatic user creation/sync
- ✅ JWT token generation
- ✅ Support for all Firebase auth providers (Google, Email, Phone, etc.)
- ✅ Firebase Admin SDK integration

## Required Dependencies

```bash
npm install firebase-admin @nestjs/jwt class-validator class-transformer
```

## Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a project or select existing
3. Enable Authentication providers you want to use
4. Generate a service account key:
   - Project Settings → Service Accounts
   - Generate New Private Key
   - Download JSON file

## Environment Variables

```env
# Option 1: Individual credentials
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=your-client-email
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"

# Option 2: Service account file path
GOOGLE_APPLICATION_CREDENTIALS=/path/to/serviceAccountKey.json

JWT_SECRET=your-jwt-secret
```

## Client-Side Integration

### Step 1: Initialize Firebase on client
```javascript
import { initializeApp } from 'firebase/app';
import { getAuth, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
```

### Step 2: Sign in and send token to backend
```javascript
const provider = new GoogleAuthProvider();
const result = await signInWithPopup(auth, provider);
const idToken = await result.user.getIdToken();

// Send to your backend
const response = await fetch('http://localhost:3000/auth/firebase/verify', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ idToken }),
});

const data = await response.json();
// Use data.token for subsequent API calls
```

## API Endpoints

### POST /auth/firebase/verify
Verify Firebase ID token and create/login user
```json
{
  "idToken": "firebase-id-token-from-client"
}
```

### GET /auth/firebase/profile
Get current user profile (requires Firebase token in Authorization header)

## Usage

After successful authentication, use the returned JWT token:

```javascript
fetch('http://localhost:3000/api/protected', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```
