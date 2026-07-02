import { and, desc, eq, isNull, ne } from 'drizzle-orm';
import { alias } from 'drizzle-orm/pg-core';
import { db } from '../db.config.js';
import { roles } from '../schema/role.schema.js';
import { users } from '../schema/user.schema.js';
import type { Role, RoleWithUserRelation } from '@/domain/entities/role.entity.js';
import type { IRoleRepository } from '@/domain/repositories/role.repository.js';
import type { RoleDto } from '@/domain/dto/role.dto.js';

export class RoleDrizzle implements IRoleRepository {
    async create(roleDto: RoleDto, createdBy: number): Promise<Role | null> {
        const [newRole] = await db
            .insert(roles)
            .values({
                role_name: roleDto.roleName,
                created_by: createdBy,
            })
            .returning();

        return newRole || null;
    }

    async getById(id: number): Promise<RoleWithUserRelation | null> {
        const creator = alias(users, 'creator');
        const updater = alias(users, 'updator');
        const deleter = alias(users, 'deleter');

        const [role] = await db
            .select({
                id: roles.id,
                role_name: roles.role_name,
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
                created_at: roles.created_at,
                updated_at: roles.updated_at,
                deleted_at: roles.deleted_at,
            })
            .from(roles)
            .leftJoin(creator, eq(roles.created_by, creator.id))
            .leftJoin(updater, eq(roles.updated_by, updater.id))
            .leftJoin(deleter, eq(roles.deleted_by, deleter.id))
            .where(and(eq(roles.id, id), isNull(roles.deleted_at)))
            .limit(1);

        return role || null;
    }

    async getByRoleName(roleDto: RoleDto): Promise<RoleWithUserRelation | null> {
        const creator = alias(users, 'creator');
        const updater = alias(users, 'updator');
        const deleter = alias(users, 'deleter');

        const [role] = await db
            .select({
                id: roles.id,
                role_name: roles.role_name,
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
                created_at: roles.created_at,
                updated_at: roles.updated_at,
                deleted_at: roles.deleted_at,
            })
            .from(roles)
            .leftJoin(creator, eq(roles.created_by, creator.id))
            .leftJoin(updater, eq(roles.updated_by, updater.id))
            .leftJoin(deleter, eq(roles.deleted_by, deleter.id))
            .where(and(eq(roles.role_name, roleDto.roleName), isNull(roles.deleted_at)))
            .limit(1);

        return role || null;
    }

    async getByRoleNameExceptCurrentRoleId(id: number, roleDto: RoleDto): Promise<RoleWithUserRelation | null> {
        const creator = alias(users, 'creator');
        const updater = alias(users, 'updator');
        const deleter = alias(users, 'deleter');

        const [role] = await db
            .select({
                id: roles.id,
                role_name: roles.role_name,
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
                created_at: roles.created_at,
                updated_at: roles.updated_at,
                deleted_at: roles.deleted_at,
            })
            .from(roles)
            .leftJoin(creator, eq(roles.created_by, creator.id))
            .leftJoin(updater, eq(roles.updated_by, updater.id))
            .leftJoin(deleter, eq(roles.deleted_by, deleter.id))
            .where(and(eq(roles.role_name, roleDto.roleName), ne(roles.id, id), isNull(roles.deleted_at)))
            .limit(1);

        return role || null;
    }

    async get(): Promise<RoleWithUserRelation[]> {
        const creator = alias(users, 'creator');
        const updater = alias(users, 'updator');
        const deleter = alias(users, 'deleter');

        return await db
            .select({
                id: roles.id,
                role_name: roles.role_name,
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
                created_at: roles.created_at,
                updated_at: roles.updated_at,
                deleted_at: roles.deleted_at,
            })
            .from(roles)
            .leftJoin(creator, eq(roles.created_by, creator.id))
            .leftJoin(updater, eq(roles.updated_by, updater.id))
            .leftJoin(deleter, eq(roles.deleted_by, deleter.id))
            .where(isNull(roles.deleted_at))
            .orderBy(desc(roles.created_at));
    }

    async update(id: number, roleDto: RoleDto, updatedBy: number): Promise<Role | null> {
        const [updatedRole] = await db
            .update(roles)
            .set({
                role_name: roleDto.roleName,
                updated_by: updatedBy,
            })
            .where(and(eq(roles.id, id), isNull(roles.deleted_at)))
            .returning();

        return updatedRole || null;
    }

    async delete(id: number, deletedBy: number): Promise<Role | null> {
        const [deletedRole] = await db
            .update(roles)
            .set({
                deleted_by: deletedBy,
                deleted_at: new Date(),
            })
            .where(and(eq(roles.id, id), isNull(roles.deleted_at)))
            .returning();

        return deletedRole || null;
    }
}
