import { Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { FirebaseAdminService } from './firebase-admin.service'

@Injectable()
export class FirebaseAuthService {
	constructor(
		private firebaseAdminService: FirebaseAdminService,
		private jwtService: JwtService
	) // Inject your user repository based on your ORM choice
	{}

	async verifyAndCreateUser(idToken: string) {
		try {
			// Verify Firebase token
			const decodedToken = await this.firebaseAdminService
				.getAuth()
				.verifyIdToken(idToken)

			const { uid, email, name, picture } = decodedToken

			// Find or create user in your database
			// This is a placeholder - implement based on your ORM
			/*
      let user = await this.userRepository.findOne({ where: { firebaseUid: uid } });
      
      if (!user) {
        user = await this.userRepository.create({
          firebaseUid: uid,
          email,
          firstName: name?.split(' ')[0] || '',
          lastName: name?.split(' ').slice(1).join(' ') || '',
          profilePicture: picture,
          authProvider: 'firebase',
        });
        await this.userRepository.save(user);
      }
      */

			// Mock user for now
			const user = {
				id: uid,
				email,
				name,
				picture,
			}

			// Generate your own JWT token
			const token = this.generateToken(user)

			return {
				message: 'Authentication successful',
				user: {
					id: user.id,
					email: user.email,
					name: user.name,
				},
				token,
			}
		} catch (error) {
			throw new UnauthorizedException('Invalid Firebase token')
		}
	}

	private generateToken(user: any): string {
		const payload = { sub: user.id, email: user.email }
		return this.jwtService.sign(payload)
	}
}
