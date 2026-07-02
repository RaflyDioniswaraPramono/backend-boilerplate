import { safeParse } from 'valibot';
import { UpdateUserDtoRules } from '@/domain/dto/user.dto.js';
import { AppError } from '@/package/errors/app.error.js';
import { HttpResponse } from '@/package/response/api.response.js';
import type { UserUseCase } from '@/usecase/user.usecase.js';
import type { Request, Response } from 'express';

export class UserController {
    constructor(private _userUseCase: UserUseCase) {}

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

    async getUserById(req: Request, res: Response): Promise<void> {
        const { id } = req.params;
        const userId = parseInt(String(id), 10);

        this.paramsIdValidation(userId);

        const user = await this._userUseCase.executeGetById(userId);

        HttpResponse(req, res, {
            success: true,
            status: 200,
            message: 'Data user berhasil diambil !',
            data: user,
        });
    }

    async getAllUser(req: Request, res: Response): Promise<void> {
        const users = await this._userUseCase.executeGetUsers();

        HttpResponse(req, res, {
            success: true,
            status: 200,
            message: users.length > 0 ? 'Data user berhasil diambil !' : 'Data user masih kosong !',
            data: users,
        });
    }

    async updateUser(req: Request, res: Response): Promise<void> {
        const { id } = req.params;
        const userId = parseInt(String(id), 10);

        this.paramsIdValidation(userId);

        const validation = safeParse(UpdateUserDtoRules, req.body);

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

        const updatedBy = parseInt(String(actorId));

        const validData = validation.output;
        const result = await this._userUseCase.executeUpdateUser(userId, validData, updatedBy);

        HttpResponse(req, res, {
            success: true,
            status: 200,
            message: 'Data user berhasil diupdate !',
            data: result,
        });
    }

    async deleteUser(req: Request, res: Response): Promise<void> {
        const { id } = req.params;
        const userId = parseInt(String(id), 10);

        this.paramsIdValidation(userId);

        const actorId = req.user?.id;
        if (!actorId) {
            throw new AppError({
                statusCode: 401,
                message: 'User tidak terautentikasi !',
            });
        }

        const deletedBy = parseInt(String(actorId));

        const deletedUser = await this._userUseCase.executeDeleteUser(userId, deletedBy);

        HttpResponse(req, res, {
            success: true,
            status: 200,
            message: 'Data user berhasil dihapus !',
            data: deletedUser,
        });
    }
}
