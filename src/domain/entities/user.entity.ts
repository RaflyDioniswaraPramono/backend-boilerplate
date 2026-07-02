import type { UserRelation } from './role.entity.js';

export interface RoleRelation {
    id: number;
    role_name: string;
}

export interface UserWithRoleRelation {
    id?: number;
    role_id: number;
    username: string;
    password?: string;
    full_name: string;
    phone_number: string;
    role: RoleRelation | null;
    created_by: UserRelation | null;
    updated_by: UserRelation | null;
    deleted_by: UserRelation | null;
    created_at?: Date;
    updated_at?: Date | null;
    deleted_at?: Date | null;
}

export interface User {
    id?: number;
    role_id: number;
    username: string;
    password?: string;
    full_name: string;
    phone_number: string;
    created_by?: number | null;
    updated_by?: number | null;
    deleted_by?: number | null;
    created_at?: Date;
    updated_at?: Date | null;
    deleted_at?: Date | null;
}
