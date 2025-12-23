import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common'
import { FirebaseTokenDto } from './dto/firebase-token.dto'
import { FirebaseAuthService } from './firebase-auth.service'
import { FirebaseAuthGuard } from './guards/firebase-auth.guard'

@Controller('auth/firebase')
export class FirebaseAuthController {
	constructor(private readonly firebaseAuthService: FirebaseAuthService) {}

	@Post('verify')
	async verifyFirebaseToken(@Body() firebaseTokenDto: FirebaseTokenDto) {
		return this.firebaseAuthService.verifyAndCreateUser(
			firebaseTokenDto.idToken
		)
	}

	@UseGuards(FirebaseAuthGuard)
	@Get('profile')
	async getProfile(@Request() req) {
		return { user: req.user }
	}
}
