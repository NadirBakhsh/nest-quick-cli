import { Module } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt'
import { FirebaseAdminService } from './firebase-admin.service'
import { FirebaseAuthController } from './firebase-auth.controller'
import { FirebaseAuthService } from './firebase-auth.service'

@Module({
	imports: [
		JwtModule.register({
			secret: process.env.JWT_SECRET || 'your-secret-key',
			signOptions: { expiresIn: '7d' },
		}),
	],
	controllers: [FirebaseAuthController],
	providers: [FirebaseAuthService, FirebaseAdminService],
	exports: [FirebaseAuthService, FirebaseAdminService],
})
export class FirebaseAuthModule {}
