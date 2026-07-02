import jwt from 'jsonwebtoken';
import { AppError } from '../errors/app.error.js';
import * as dotenv from 'dotenv';

dotenv.config();

const JWT_SECRET_KEY: string = process.env.JWT_SECRET_KEY as string;

interface TokenPayload {
    id: number;
    username: string;
    role_id: number;
}

export const generateToken = (user: TokenPayload): string => {
    const { id, username, role_id } = user;

    if (!id || !username || !role_id) {
        throw new AppError({
            statusCode: 400,
            message: 'Data user tidak lengkap untuk generate token!',
        });
    }

    const payload = {
        id,
        username,
        role_id,
    };

    const token = jwt.sign(payload, JWT_SECRET_KEY, {
        jwtid: String(id),
        subject: user.username,
        expiresIn: '1h',
    });

    return token;
};

export const verifyToken = (token: string): TokenPayload => {
    return jwt.verify(token, JWT_SECRET_KEY) as TokenPayload;
};
