import { safeParse } from 'valibot';
import { SignInDtoRules, SignUpDtoRules } from '@/domain/dto/auth.dto.js';
import { AppError } from '@/package/errors/app.error.js';
import { HttpResponse } from '@/package/response/api.response.js';
import type { AuthUseCase } from '@/usecase/auth.usecase.js';
import type { Request, Response } from 'express';

export class AuthController {
    constructor(private _authUseCase: AuthUseCase) {}

    async signUp(req: Request, res: Response): Promise<void> {
        const validation = safeParse(SignUpDtoRules, req.body);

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

        const createdBy = parseInt(String(actorId));

        const validData = validation.output;
        const result = await this._authUseCase.executeSignUp(validData, createdBy);

        HttpResponse(req, res, {
            success: true,
            status: 200,
            message: 'Data user berhasil dibuat !',
            data: result,
        });
    }

    async signIn(req: Request, res: Response): Promise<void> {
        const validation = safeParse(SignInDtoRules, req.body);

        if (!validation.success) {
            HttpResponse(req, res, {
                success: false,
                status: 400,
                message: validation.issues[0].message,
            });

            return;
        }

        const validData = validation.output;

        const token = await this._authUseCase.executeSignIn(validData);

        res.cookie('ACCESS_TOKEN', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            maxAge: 60 * 60 * 1000,
        });

        HttpResponse(req, res, {
            success: true,
            status: 200,
            message: 'Sign in berhasil !',
        });
    }
}
