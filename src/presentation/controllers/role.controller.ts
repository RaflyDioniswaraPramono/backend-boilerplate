import { AppError } from '@/package/errors/app.error.js';
import { HttpResponse } from '@/package/response/api.response.js';
import type { Request, Response } from 'express';
import type { RoleUseCase } from '@/usecase/role.usecase.js';
import type { Role, RoleWithUserRelation } from '@/domain/entities/role.entity.js';
import { safeParse } from 'valibot';
import { RoleDtoRules } from '@/domain/dto/role.dto.js';

export class RoleController {
    constructor(private _roleUseCase: RoleUseCase) {}

    private paramsIdValidation(id: number): void {
        if (isNaN(id)) {
            throw new AppError({
                statusCode: 400,
                message: 'Id role harus berupa angka !',
            });
        }

        if (!id) {
            throw new AppError({
                statusCode: 400,
                message: 'Id role tidak boleh kosong !',
            });
        }

        if (id <= 0) {
            throw new AppError({
                statusCode: 400,
                message: 'Id role tidak valid !',
            });
        }
    }

    async createRole(req: Request, res: Response): Promise<void> {
        const validation = safeParse(RoleDtoRules, req.body);

        if (!validation.success) {
            HttpResponse(req, res, {
                success: false,
                status: 400,
                message: validation.issues[0].message,
            });

            return;
        }

        const actorId = req.user?.id;
        if (!actorId) {
            throw new AppError({
                statusCode: 401,
                message: 'User tidak terautentikasi !',
            });
        }

        const validData = validation.output;
        const createdBy = parseInt(String(actorId));
        const result = await this._roleUseCase.executeCreateRole(validData, createdBy);

        res.status(200).json({
            success: true,
            message: 'Data role berhasil dibuat !',
            data: result,
        });
    }

    async getAllRoles(req: Request, res: Response): Promise<void> {
        const roles = await this._roleUseCase.executeGetRoles();

        HttpResponse<RoleWithUserRelation>(req, res, {
            success: true,
            status: 200,
            message: roles.length > 0 ? 'Data role berhasil diambil !' : 'Data role masih kosong !',
            data: roles,
        });
    }

    async getRoleById(req: Request, res: Response): Promise<void> {
        const { id } = req.params;
        const roleId = parseInt(String(id), 10);

        this.paramsIdValidation(roleId);

        const role = await this._roleUseCase.executeGetRoleById(roleId);

        HttpResponse<RoleWithUserRelation>(req, res, {
            success: true,
            status: 200,
            message: 'Data role berhasil diambil !',
            data: role,
        });
    }

    async updateRole(req: Request, res: Response): Promise<void> {
        const { id } = req.params;
        const roleId = parseInt(String(id), 10);

        this.paramsIdValidation(roleId);

        const validation = safeParse(RoleDtoRules, req.body);

        if (!validation.success) {
            HttpResponse(req, res, {
                success: false,
                status: 400,
                message: validation.issues[0].message,
            });

            return;
        }

        const actorId = req.user?.id;
        if (!actorId) {
            throw new AppError({
                statusCode: 401,
                message: 'User tidak terautentikasi !',
            });
        }

        const validData = validation.output;
        const updatedBy = parseInt(String(actorId));
        const updatedRole = await this._roleUseCase.executeUpdateRole(roleId, validData, updatedBy);

        HttpResponse(req, res, {
            success: true,
            status: 200,
            message: 'Data role berhasil diupdate !',
            data: updatedRole,
        });
    }

    async deleteRole(req: Request, res: Response): Promise<void> {
        const { id } = req.params;
        const roleId = parseInt(String(id), 10);

        this.paramsIdValidation(roleId);

        const actorId = req.user?.id;
        if (!actorId) {
            throw new AppError({
                statusCode: 401,
                message: 'User tidak terautentikasi !',
            });
        }

        const deletedBy = parseInt(String(actorId));
        const deletedRole = await this._roleUseCase.executeDeleteRole(roleId, deletedBy);

        HttpResponse(req, res, {
            success: true,
            status: 200,
            message: 'Data role berhasil dihapus !',
            data: deletedRole,
        });
    }
}
