import {
	BadRequestException,
	ConflictException,
	Injectable,
	NotFoundException,
	UnauthorizedException,
} from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { InjectRepository } from '@nestjs/typeorm'
import * as bcrypt from 'bcrypt'
import * as crypto from 'crypto'
import { Repository } from 'typeorm'
import { ChangePasswordDto } from './dto/change-password.dto'
import { ForgotPasswordDto } from './dto/forgot-password.dto'
import { ResetPasswordDto } from './dto/reset-password.dto'
import { SignInDto } from './dto/signin.dto'
import { SignUpDto } from './dto/signup.dto'
import { User } from './entities/user.entity'
import { MailService } from './mail.service'

@Injectable()
export class AuthService {
	constructor(
		@InjectRepository(User)
		private userRepository: Repository<User>,
		private jwtService: JwtService,
		private mailService: MailService
	) {}

	async signUp(signUpDto: SignUpDto) {
		const { email, password, firstName, lastName } = signUpDto

		// Check if user exists
		const existingUser = await this.userRepository.findOne({
			where: { email },
		})

		if (existingUser) {
			throw new ConflictException('Email already exists')
		}

		// Hash password
		const hashedPassword = await bcrypt.hash(password, 10)

		// Create user
		const user = this.userRepository.create({
			email,
			password: hashedPassword,
			firstName,
			lastName,
		})

		await this.userRepository.save(user)

		// Generate token
		const token = this.generateToken(user)

		return {
			message: 'User created successfully',
			user: {
				id: user.id,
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
		const user = await this.userRepository.findOne({
			where: { email },
			select: ['id', 'email', 'password', 'firstName', 'lastName'],
		})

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
				id: user.id,
				email: user.email,
				firstName: user.firstName,
				lastName: user.lastName,
			},
			token,
		}
	}

	async forgotPassword(forgotPasswordDto: ForgotPasswordDto) {
		const { email } = forgotPasswordDto

		const user = await this.userRepository.findOne({ where: { email } })

		if (!user) {
			// Don't reveal if email exists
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

		await this.userRepository.save(user)

		// Send email
		await this.mailService.sendPasswordResetEmail(email, resetToken)

		return { message: 'If email exists, reset link has been sent' }
	}

	async resetPassword(resetPasswordDto: ResetPasswordDto) {
		const { token, newPassword } = resetPasswordDto

		const hashedToken = crypto.createHash('sha256').update(token).digest('hex')

		const user = await this.userRepository.findOne({
			where: {
				resetPasswordToken: hashedToken,
			},
		})

		if (!user || user.resetPasswordExpires < new Date()) {
			throw new BadRequestException('Invalid or expired reset token')
		}

		// Hash new password
		const hashedPassword = await bcrypt.hash(newPassword, 10)

		user.password = hashedPassword
		user.resetPasswordToken = null
		user.resetPasswordExpires = null

		await this.userRepository.save(user)

		return { message: 'Password reset successfully' }
	}

	async changePassword(userId: string, changePasswordDto: ChangePasswordDto) {
		const { currentPassword, newPassword } = changePasswordDto

		const user = await this.userRepository.findOne({
			where: { id: userId },
			select: ['id', 'password'],
		})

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

		await this.userRepository.save(user)

		return { message: 'Password changed successfully' }
	}

	async getProfile(userId: string) {
		const user = await this.userRepository.findOne({
			where: { id: userId },
			select: ['id', 'email', 'firstName', 'lastName', 'createdAt'],
		})

		if (!user) {
			throw new NotFoundException('User not found')
		}

		return { user }
	}

	private generateToken(user: User): string {
		const payload = { sub: user.id, email: user.email }
		return this.jwtService.sign(payload)
	}
}
