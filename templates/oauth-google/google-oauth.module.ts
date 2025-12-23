import { Module } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt'
import { PassportModule } from '@nestjs/passport'
import { GoogleOAuthController } from './google-oauth.controller'
import { GoogleOAuthService } from './google-oauth.service'
import { GoogleStrategy } from './strategies/google.strategy'
import { JwtStrategy } from './strategies/jwt.strategy'

@Module({
	imports: [
		PassportModule,
		JwtModule.register({
			secret: process.env.JWT_SECRET || 'your-secret-key',
			signOptions: { expiresIn: '7d' },
		}),
	],
	controllers: [GoogleOAuthController],
	providers: [GoogleOAuthService, GoogleStrategy, JwtStrategy],
	exports: [GoogleOAuthService],
})
export class GoogleOAuthModule {}
