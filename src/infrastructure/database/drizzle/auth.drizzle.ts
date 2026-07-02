import type { IAuthRepository } from '@/domain/repositories/auth.repository.js';
import { db } from '../db.config.js';
import { users } from '../schema/user.schema.js';
import type { User } from '@/domain/entities/user.entity.js';
import type { SignUpDto } from '@/domain/dto/auth.dto.js';

export class AuthDrizzle implements IAuthRepository {
    constructor() {}

    async signUp(signUpDto: SignUpDto, createdBy: number): Promise<User | null> {
        const [newUser] = await db
            .insert(users)
            .values({
                role_id: signUpDto.roleId,
                username: signUpDto.username,
                password: signUpDto.password,
                full_name: signUpDto.fullName,
                phone_number: signUpDto.phoneNumber,
                created_by: createdBy,
            })
            .returning();

        return newUser || null;
    }
}
