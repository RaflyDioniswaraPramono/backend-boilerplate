import type { SignUpDto } from '@/domain/dto/auth.dto.js';
import type { User } from '../entities/user.entity.js';

export interface IAuthRepository {
    signUp(signUpDto: SignUpDto, createdBy: number): Promise<User | null>;
}
