export interface UserRelation {
    id: number
    username: string
    full_name: string
    phone_number: string
}

export interface RoleWithUserRelation {
    id?: number;
    role_name: string;
    created_by: UserRelation | null;
    updated_by: UserRelation | null;
    deleted_by: UserRelation | null;
    created_at?: Date;
    updated_at?: Date | null;
    deleted_at?: Date | null;
}

export interface Role {
    id?: number;
    role_name: string;
    created_by?: number | null;
    updated_by?: number | null;
    deleted_by?: number | null;
    created_at?: Date;
    updated_at?: Date | null;
    deleted_at?: Date | null;
}
