import { IsNotEmpty, IsString } from 'class-validator'

export class FirebaseTokenDto {
	@IsString()
	@IsNotEmpty()
	idToken: string
}
