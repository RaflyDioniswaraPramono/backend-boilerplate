import { AppError } from '@/package/errors/app.error.js';
import { comparePassword, hashPassword } from '@/package/utility/bcrypt.js';
import type { IAuthRepository } from '@/domain/repositories/auth.repository.js';
import type { IRoleRepository } from '@/domain/repositories/role.repository.js';
import type { IUserRepository } from '@/domain/repositories/user.repository.js';
import type { SignInDto, SignUpDto } from '@/domain/dto/auth.dto.js';
import { generateToken } from '@/package/utility/jwt.js';

export class AuthUseCase {
    constructor(
        private _roleRepository: IRoleRepository,
        private _userRepository: IUserRepository,
        private _authRepository: IAuthRepository,
    ) {}

    async executeSignUp(signUpDto: SignUpDto, createdBy: number) {
        const isRoleExists = await this._roleRepository.getById(signUpDto.roleId);

        if (!isRoleExists) {
            throw new AppError({
                statusCode: 404,
                message: `Id role dengan id ${signUpDto.roleId} tidak ditemukan !`,
            });
        }

        const isUsernameExists = await this._userRepository.getByUsername(signUpDto.username);

        if (isUsernameExists) {
            throw new AppError({
                statusCode: 404,
                message: `Username dengan nama ${signUpDto.username} sudah digunakan !`,
            });
        }

        const isPhoneNumberExists = await this._userRepository.getByPhoneNumber(signUpDto.phoneNumber);

        if (isPhoneNumberExists) {
            throw new AppError({
                statusCode: 404,
                message: `Nomor telepon dengan nomor ${signUpDto.phoneNumber} sudah digunakan !`,
            });
        }

        const hashedPassword = hashPassword(signUpDto.password);

        const newUserDto = {
            roleId: signUpDto.roleId,
            username: signUpDto.username,
            password: hashedPassword,
            fullName: signUpDto.fullName,
            phoneNumber: signUpDto.phoneNumber,
        };

        return this._authRepository.signUp(newUserDto, createdBy);
    }

    async executeSignIn(signInDto: SignInDto): Promise<string> {
        const user = await this._userRepository.getByUsername(signInDto.username);

        if (!user) {
            throw new AppError({
                statusCode: 404,
                message: `Username dengan nama ${signInDto.username} tidak ditemukan !`,
                errorTarget: 'username',
            });
        }

        const isPasswordMatch = comparePassword(signInDto.password, String(user.password));

        if (!isPasswordMatch) {
            throw new AppError({
                statusCode: 401,
                message: `Password salah !`,
                errorTarget: 'password',
            });
        }

        const userTokenPayload = {
            id: Number(user.id),
            role_id: Number(user.role_id),
            username: String(user.username),
        };

        const token = generateToken(userTokenPayload);

        return token;
    }
}
