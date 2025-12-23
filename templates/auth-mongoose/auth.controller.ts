import {
	Body,
	Controller,
	Get,
	Patch,
	Post,
	Request,
	UseGuards,
} from '@nestjs/common'
import { AuthService } from './auth.service'
import { ChangePasswordDto } from './dto/change-password.dto'
import { ForgotPasswordDto } from './dto/forgot-password.dto'
import { ResetPasswordDto } from './dto/reset-password.dto'
import { SignInDto } from './dto/signin.dto'
import { SignUpDto } from './dto/signup.dto'
import { JwtAuthGuard } from './guards/jwt-auth.guard'

@Controller('auth')
export class AuthController {
	constructor(private readonly authService: AuthService) {}

	@Post('signup')
	async signUp(@Body() signUpDto: SignUpDto) {
		return this.authService.signUp(signUpDto)
	}

	@Post('signin')
	async signIn(@Body() signInDto: SignInDto) {
		return this.authService.signIn(signInDto)
	}

	@Post('forgot-password')
	async forgotPassword(@Body() forgotPasswordDto: ForgotPasswordDto) {
		return this.authService.forgotPassword(forgotPasswordDto)
	}

	@Post('reset-password')
	async resetPassword(@Body() resetPasswordDto: ResetPasswordDto) {
		return this.authService.resetPassword(resetPasswordDto)
	}

	@UseGuards(JwtAuthGuard)
	@Patch('change-password')
	async changePassword(
		@Request() req,
		@Body() changePasswordDto: ChangePasswordDto
	) {
		return this.authService.changePassword(req.user.id, changePasswordDto)
	}

	@UseGuards(JwtAuthGuard)
	@Get('profile')
	async getProfile(@Request() req) {
		return this.authService.getProfile(req.user.id)
	}

	@UseGuards(JwtAuthGuard)
	@Post('logout')
	async logout(@Request() req) {
		return { message: 'Logged out successfully' }
	}
}
