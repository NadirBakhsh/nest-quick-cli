import { Controller, Get, Req, Res, UseGuards } from '@nestjs/common'
import { AuthGuard } from '@nestjs/passport'
import { Response } from 'express'
import { GoogleOAuthService } from './google-oauth.service'

@Controller('auth/google')
export class GoogleOAuthController {
	constructor(private readonly googleOAuthService: GoogleOAuthService) {}

	@Get()
	@UseGuards(AuthGuard('google'))
	async googleAuth() {
		// Initiates the Google OAuth flow
	}

	@Get('callback')
	@UseGuards(AuthGuard('google'))
	async googleAuthCallback(@Req() req, @Res() res: Response) {
		const { token, user } = await this.googleOAuthService.handleGoogleLogin(
			req.user
		)

		// Redirect to frontend with token
		const redirectUrl = `${process.env.FRONTEND_URL}/auth/callback?token=${token}`
		return res.redirect(redirectUrl)
	}
}
