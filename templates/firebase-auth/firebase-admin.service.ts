import { Injectable, OnModuleInit } from '@nestjs/common'
import * as admin from 'firebase-admin'

@Injectable()
export class FirebaseAdminService implements OnModuleInit {
	private app: admin.app.App

	onModuleInit() {
		// Initialize Firebase Admin SDK
		// Option 1: Using service account file
		/*
    this.app = admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      }),
    });
    */

		// Option 2: Using service account JSON file
		/*
    const serviceAccount = require('../path/to/serviceAccountKey.json');
    this.app = admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
    */

		// Option 3: Using application default credentials (for deployed environments)
		this.app = admin.initializeApp({
			credential: admin.credential.applicationDefault(),
		})
	}

	getAuth() {
		return this.app.auth()
	}

	getFirestore() {
		return this.app.firestore()
	}
}
