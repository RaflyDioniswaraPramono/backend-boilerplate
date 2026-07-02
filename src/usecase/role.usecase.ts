import { AppError } from '../package/errors/app.error.js';
import type { RoleDto } from '@/domain/dto/role.dto.js';
import type { IRoleRepository } from '../domain/repositories/role.repository.js';

export class RoleUseCase {
    constructor(private _roleRepository: IRoleRepository) {}

    async executeCreateRole(roleDto: RoleDto, createdBy: number) {
        const isRoleExists = await this._roleRepository.getByRoleName(roleDto);
        if (isRoleExists) {
            throw new AppError({
                statusCode: 409,
                message: `Role dengan nama ${roleDto.roleName} sudah ada !`,
            });
        }

        return await this._roleRepository.create(roleDto, createdBy);
    }

    async executeGetRoles() {
        return await this._roleRepository.get();
    }

    async executeGetRoleById(id: number) {
        const role = await this._roleRepository.getById(id);

        if (!role) {
            throw new AppError({
                statusCode: 404,
                message: 'Role tidak ditemukan !',
            });
        }

        return role;
    }

    async executeUpdateRole(id: number, roleDto: RoleDto, updatedBy: number) {
        await this._roleRepository.getById(id);

        const role = await this._roleRepository.getByRoleNameExceptCurrentRoleId(id, roleDto);

        if (role) {
            throw new AppError({
                statusCode: 409,
                message: `Data role dengan nama ${roleDto.roleName} sudah digunakan !`,
            });
        }

        return await this._roleRepository.update(id, roleDto, updatedBy);
    }

    async executeDeleteRole(id: number, deletedBy: number) {
        const role = await this._roleRepository.getById(id);

        if (!role) {
            throw new AppError({
                statusCode: 404,
                message: 'Role tidak ditemukan !',
            });
        }

        return await this._roleRepository.delete(id, deletedBy);
    }
}
