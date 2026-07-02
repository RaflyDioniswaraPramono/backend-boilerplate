import type { Role, RoleWithUserRelation } from '../entities/role.entity.js';
import type { RoleDto } from '../dto/role.dto.js';

export interface IRoleRepository {
    create(roleDto: RoleDto, createdBy: number): Promise<Role | null>;
    getById(id: number): Promise<RoleWithUserRelation | null>;
    getByRoleName(roleDto: RoleDto): Promise<RoleWithUserRelation | null>;
    getByRoleNameExceptCurrentRoleId(id: number, roleDto: RoleDto): Promise<RoleWithUserRelation | null>;
    get(): Promise<RoleWithUserRelation[]>;
    update(id: number, roleDto: RoleDto, updatedBy: number): Promise<Role | null>;
    delete(id: number, deletedBy: number): Promise<Role | null>;
}
