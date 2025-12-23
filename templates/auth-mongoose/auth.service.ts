import {
	BadRequestException,
	ConflictException,
	Injectable,
	NotFoundException,
	UnauthorizedException,
} from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { InjectModel } from '@nestjs/mongoose'
import * as bcrypt from 'bcrypt'
import * as crypto from 'crypto'
import { Model } from 'mongoose'
import { ChangePasswordDto } from './dto/change-password.dto'
import { ForgotPasswordDto } from './dto/forgot-password.dto'
import { ResetPasswordDto } from './dto/reset-password.dto'
import { SignInDto } from './dto/signin.dto'
import { SignUpDto } from './dto/signup.dto'
import { MailService } from './mail.service'
import { User } from './schemas/user.schema'

@Injectable()
export class AuthService {
	constructor(
		@InjectModel(User.name)
		private userModel: Model<User>,
		private jwtService: JwtService,
		private mailService: MailService
	) {}

	async signUp(signUpDto: SignUpDto) {
		const { email, password, firstName, lastName } = signUpDto

		// Check if user exists
		const existingUser = await this.userModel.findOne({ email })

		if (existingUser) {
			throw new ConflictException('Email already exists')
		}

		// Hash password
		const hashedPassword = await bcrypt.hash(password, 10)

		// Create user
		const user = new this.userModel({
			email,
			password: hashedPassword,
			firstName,
			lastName,
		})

		await user.save()

		// Generate token
		const token = this.generateToken(user)

		return {
			message: 'User created successfully',
			user: {
				id: user._id,
				email: user.email,
				firstName: user.firstName,
				lastName: user.lastName,
			},
			token,
		}
	}

	async signIn(signInDto: SignInDto) {
		const { email, password } = signInDto

		// Find user
		const user = await this.userModel.findOne({ email }).select('+password')

		if (!user) {
			throw new UnauthorizedException('Invalid credentials')
		}

		// Verify password
		const isPasswordValid = await bcrypt.compare(password, user.password)

		if (!isPasswordValid) {
			throw new UnauthorizedException('Invalid credentials')
		}

		// Generate token
		const token = this.generateToken(user)

		return {
			message: 'Signed in successfully',
			user: {
				id: user._id,
				email: user.email,
				firstName: user.firstName,
				lastName: user.lastName,
			},
			token,
		}
	}

	async forgotPassword(forgotPasswordDto: ForgotPasswordDto) {
		const { email } = forgotPasswordDto

		const user = await this.userModel.findOne({ email })

		if (!user) {
			return { message: 'If email exists, reset link has been sent' }
		}

		// Generate reset token
		const resetToken = crypto.randomBytes(32).toString('hex')
		const hashedToken = crypto
			.createHash('sha256')
			.update(resetToken)
			.digest('hex')

		user.resetPasswordToken = hashedToken
		user.resetPasswordExpires = new Date(Date.now() + 3600000) // 1 hour

		await user.save()

		// Send email
		await this.mailService.sendPasswordResetEmail(email, resetToken)

		return { message: 'If email exists, reset link has been sent' }
	}

	async resetPassword(resetPasswordDto: ResetPasswordDto) {
		const { token, newPassword } = resetPasswordDto

		const hashedToken = crypto.createHash('sha256').update(token).digest('hex')

		const user = await this.userModel.findOne({
			resetPasswordToken: hashedToken,
			resetPasswordExpires: { $gt: Date.now() },
		})

		if (!user) {
			throw new BadRequestException('Invalid or expired reset token')
		}

		// Hash new password
		const hashedPassword = await bcrypt.hash(newPassword, 10)

		user.password = hashedPassword
		user.resetPasswordToken = undefined
		user.resetPasswordExpires = undefined

		await user.save()

		return { message: 'Password reset successfully' }
	}

	async changePassword(userId: string, changePasswordDto: ChangePasswordDto) {
		const { currentPassword, newPassword } = changePasswordDto

		const user = await this.userModel.findById(userId).select('+password')

		if (!user) {
			throw new NotFoundException('User not found')
		}

		// Verify current password
		const isPasswordValid = await bcrypt.compare(currentPassword, user.password)

		if (!isPasswordValid) {
			throw new UnauthorizedException('Current password is incorrect')
		}

		// Hash new password
		const hashedPassword = await bcrypt.hash(newPassword, 10)
		user.password = hashedPassword

		await user.save()

		return { message: 'Password changed successfully' }
	}

	async getProfile(userId: string) {
		const user = await this.userModel.findById(userId)

		if (!user) {
			throw new NotFoundException('User not found')
		}

		return {
			user: {
				id: user._id,
				email: user.email,
				firstName: user.firstName,
				lastName: user.lastName,
				createdAt: user.createdAt,
			},
		}
	}

	private generateToken(user: any): string {
		const payload = { sub: user._id.toString(), email: user.email }
		return this.jwtService.sign(payload)
	}
}
