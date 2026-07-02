interface AppErrorOptions {
    message: string;
    statusCode?: number;
    errorTarget?: string;
}

export class AppError extends Error {
    public statusCode: number;
    public errorTarget?: string;

    constructor(options: AppErrorOptions) {
        super(options.message);
        this.statusCode = options.statusCode ?? 400;
        this.errorTarget = options.errorTarget || '';

        Object.setPrototypeOf(this, AppError.prototype);
    }
}
