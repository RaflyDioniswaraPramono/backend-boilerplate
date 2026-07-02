import type { NextFunction, Request, Response } from 'express';
import { AppError } from './app.error.js';
import { HttpResponse } from '../response/api.response.js';

export const globalErrorHandler = (err: any, req: Request, res: Response, next: NextFunction): void => {
    console.log(err);

    if (err instanceof AppError) {
        HttpResponse(req, res, {
            success: false,
            status: err.statusCode,
            message: err.message,
            error_target: err.errorTarget,
        });

        return;
    }

    HttpResponse(req, res, {
        success: false,
        status: 500,
        message: 'Terjadi kesalahan internal pada server',
    });
};
