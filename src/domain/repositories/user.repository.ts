import type { UpdateUserDto } from '@/domain/dto/user.dto.js';
import type { User, UserWithRoleRelation } from '../entities/user.entity.js';

export interface IUserRepository {
    getById(id: number): Promise<UserWithRoleRelation | null>;
    getByUsername(username: string): Promise<UserWithRoleRelation | null>;
    getByPhoneNumber(phoneNumber: string): Promise<UserWithRoleRelation | null>;
    getByPhoneNumberExceptCurrentUserId(id: number, phoneNumber: string): Promise<UserWithRoleRelation | null>;
    get(): Promise<UserWithRoleRelation[]>;
    update(id: number, updateUserDto: UpdateUserDto, updatedBy: number): Promise<User | null>;
    delete(id: number, deletedBy: number): Promise<User | null>;
}
