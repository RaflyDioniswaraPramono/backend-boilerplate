import jwt from 'jsonwebtoken';
import { AppError } from '@/package/errors/app.error.js';
import { HttpResponse } from '@/package/response/api.response.js';
import type { NextFunction, Request, Response } from 'express';
import { verifyToken } from '@/package/utility/jwt.js';

export const auth = (req: Request, res: Response, next: NextFunction): void => {
    try {
        const token = req.cookies.ACCESS_TOKEN;

        if (!token) {
            throw new AppError({
                statusCode: 401,
                message: 'Anda tidak terautentikasi !',
            });
        }

        const decoded = verifyToken(token);
        req.user = decoded;

        next();
    } catch (error) {
        HttpResponse(req, res, {
            success: false,
            status: 401,
            message: 'Anda tidak terautentikasi !',
        });
    }
};
