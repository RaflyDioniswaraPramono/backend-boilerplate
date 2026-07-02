import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import type { Request, Response } from 'express';

import roleRoutes from './presentation/routes/role.routes.js';
import userRoutes from './presentation/routes/user.routes.js';
import authRoutes from './presentation/routes/auth.routes.js';
import { globalErrorHandler } from './package/errors/global.error.js';

dotenv.config();

const app = express();

app.use(
    cors({
        allowedHeaders: ['POST', 'GET', 'PUT', 'DELETE'],
        credentials: true,
        origin: ['http://localhost:4200'],
    }),
);
app.use(express.json());
app.use(cookieParser());

app.use('/api', roleRoutes);
app.use('/api', userRoutes);
app.use('/api/auth', authRoutes);

app.get('/api', (req: Request, res: Response) => {
    res.json({
        message: 'Backend server is running !',
    });
});

app.use(globalErrorHandler);

const PORT = process.env.APP_PORT || '3000';

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT} !`);
});
