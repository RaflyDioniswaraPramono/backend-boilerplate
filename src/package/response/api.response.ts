import type { Request, Response } from 'express';

export interface Metadata {
    page: number;
    limit: number;
    total_items: number;
    total_pages: number;
    has_next_page: boolean;
    has_prev_page: boolean;
}

export interface Info {
    method: string;
    url: string;
    date: Date;
}

export interface IHttpResponse<T = any> {
    success: boolean;
    status: number;
    message: string;
    data?: T | T[] | undefined;
    metadata?: Metadata | undefined;
    error_target?: string | undefined;
}

const HttpResponse = <T>(req: Request, res: Response, payload: IHttpResponse<T>) => {
    return res.status(payload.status).json({
        success: payload.success,
        status: payload.status,
        message: payload.message,
        data: payload.data ?? null,
        ...(payload.metadata && { metadata: payload.metadata }),
        ...(payload.error_target && { error_target: payload.error_target }),
        info: {
            method: req.method,
            url: req.originalUrl,
            date: new Date(),
        },
    });
};

export { HttpResponse };
