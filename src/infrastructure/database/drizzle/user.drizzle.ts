import { and, desc, eq, isNull, ne } from 'drizzle-orm';
import { db } from '../db.config.js';
import { users } from '../schema/user.schema.js';
import type { User, UserWithRoleRelation } from '@/domain/entities/user.entity.js';
import type { IUserRepository } from '@/domain/repositories/user.repository.js';
import type { UpdateUserDto } from '@/domain/dto/user.dto.js';
import { roles } from '../schema/role.schema.js';
import { alias } from 'drizzle-orm/pg-core';

export class UserDrizzle implements IUserRepository {
    private getBaseQuery(includePassword = false) {
        const creator = alias(users, 'creator');
        const updater = alias(users, 'updater');
        const deleter = alias(users, 'deleter');

        return db
            .select({
                id: users.id,
                role_id: users.role_id,
                username: users.username,
                ...(includePassword && { password: users.password }),
                full_name: users.full_name,
                phone_number: users.phone_number,
                role: {
                    id: roles.id,
                    role_name: roles.role_name,
                },
                created_by: {
                    id: creator.id,
                    username: creator.username,
                    full_name: creator.full_name,
                    phone_number: creator.phone_number,
                },
                updated_by: {
                    id: updater.id,
                    username: updater.username,
                    full_name: updater.full_name,
                    phone_number: updater.phone_number,
                },
                deleted_by: {
                    id: deleter.id,
                    username: deleter.username,
                    full_name: deleter.full_name,
                    phone_number: deleter.phone_number,
                },
                created_at: users.created_at,
                updated_at: users.updated_at,
                deleted_at: users.deleted_at,
            })
            .from(users)
            .leftJoin(roles, eq(users.role_id, roles.id))
            .leftJoin(creator, eq(users.created_by, creator.id))
            .leftJoin(updater, eq(users.updated_by, updater.id))
            .leftJoin(deleter, eq(users.deleted_by, deleter.id));
    }

    async getById(id: number): Promise<UserWithRoleRelation | null> {
        const [user] = await this.getBaseQuery(false)
            .where(and(eq(users.id, id), isNull(users.deleted_at)))
            .limit(1);

        return user || null;
    }

    async getByUsername(username: string): Promise<UserWithRoleRelation | null> {
        const [user] = await this.getBaseQuery(true)
            .where(and(eq(users.username, username), isNull(users.deleted_at)))
            .limit(1);

        return user || null;
    }

    async getByPhoneNumber(phoneNumber: string): Promise<UserWithRoleRelation | null> {
        const [user] = await this.getBaseQuery(false)
            .where(and(eq(users.phone_number, phoneNumber), isNull(users.deleted_at)))
            .limit(1);

        return user || null;
    }

    async getByPhoneNumberExceptCurrentUserId(id: number, phoneNumber: string): Promise<UserWithRoleRelation | null> {
        const [user] = await this.getBaseQuery(false)
            .where(and(eq(users.phone_number, phoneNumber), ne(users.id, id), isNull(users.deleted_at)))
            .limit(1);

        return user || null;
    }

    async get(): Promise<UserWithRoleRelation[]> {
        return await this.getBaseQuery(false).where(isNull(users.deleted_at)).orderBy(desc(users.created_at));
    }

    async update(id: number, updateUserDto: UpdateUserDto, updatedBy: number): Promise<User | null> {
        const [updatedUser] = await db
            .update(users)
            .set({
                role_id: updateUserDto.roleId,
                full_name: updateUserDto.fullName,
                phone_number: updateUserDto.phoneNumber,
                updated_by: updatedBy,
            })
            .where(and(eq(users.id, id), isNull(users.deleted_at)))
            .returning();

        return updatedUser || null;
    }

    async delete(id: number, deletedBy: number): Promise<User | null> {
        const [deletedUser] = await db
            .update(users)
            .set({
                deleted_by: deletedBy,
                deleted_at: new Date(),
            })
            .where(and(eq(users.id, id), isNull(users.deleted_at)))
            .returning();

        return deletedUser || null;
    }
}
