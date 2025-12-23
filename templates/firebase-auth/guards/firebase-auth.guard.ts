import {
	CanActivate,
	ExecutionContext,
	Injectable,
	UnauthorizedException,
} from '@nestjs/common'
import { FirebaseAdminService } from '../firebase-admin.service'

@Injectable()
export class FirebaseAuthGuard implements CanActivate {
	constructor(private firebaseAdminService: FirebaseAdminService) {}

	async canActivate(context: ExecutionContext): Promise<boolean> {
		const request = context.switchToHttp().getRequest()
		const token = this.extractTokenFromHeader(request)

		if (!token) {
			throw new UnauthorizedException('No token provided')
		}

		try {
			const decodedToken = await this.firebaseAdminService
				.getAuth()
				.verifyIdToken(token)

			request.user = {
				id: decodedToken.uid,
				email: decodedToken.email,
				name: decodedToken.name,
			}

			return true
		} catch (error) {
			throw new UnauthorizedException('Invalid token')
		}
	}

	private extractTokenFromHeader(request: any): string | undefined {
		const [type, token] = request.headers.authorization?.split(' ') ?? []
		return type === 'Bearer' ? token : undefined
	}
}
