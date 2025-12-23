import {
	Column,
	CreateDateColumn,
	Entity,
	PrimaryGeneratedColumn,
	UpdateDateColumn,
} from 'typeorm'

@Entity('users')
export class User {
	@PrimaryGeneratedColumn('uuid')
	id: string

	@Column({ unique: true })
	email: string

	@Column({ select: false })
	password: string

	@Column()
	firstName: string

	@Column()
	lastName: string

	@Column({ nullable: true })
	resetPasswordToken: string

	@Column({ type: 'timestamp', nullable: true })
	resetPasswordExpires: Date

	@CreateDateColumn()
	createdAt: Date

	@UpdateDateColumn()
	updatedAt: Date
}
