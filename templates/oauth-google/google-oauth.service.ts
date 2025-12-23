import { Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
// Import your User model/repository here based on your ORM choice

@Injectable()
export class GoogleOAuthService {
	constructor(
		private jwtService: JwtService
	) // Inject your user repository here
	{}

	async handleGoogleLogin(profile: any) {
		const { email, firstName, lastName, picture } = profile

		// Check if user exists or create new user
		// This is a placeholder - implement based on your ORM
		/*
    let user = await this.userRepository.findOne({ where: { email } });
    
    if (!user) {
      user = await this.userRepository.create({
        email,
        firstName,
        lastName,
        profilePicture: picture,
        authProvider: 'google',
      });
      await this.userRepository.save(user);
    }
    */

		// For now, return mock data
		const user = {
			id: 'mock-id',
			email,
			firstName,
			lastName,
		}

		const token = this.generateToken(user)

		return {
			user,
			token,
		}
	}

	private generateToken(user: any): string {
		const payload = { sub: user.id, email: user.email }
		return this.jwtService.sign(payload)
	}

	async validateUser(profile: any) {
		return {
			email: profile.emails[0].value,
			firstName: profile.name.givenName,
			lastName: profile.name.familyName,
			picture: profile.photos[0].value,
		}
	}
}
