import { AppError } from '@/package/errors/app.error.js';
import type { IUserRepository } from '@/domain/repositories/user.repository.js';
import type { UpdateUserDto } from '@/domain/dto/user.dto.js';
import type { IRoleRepository } from '@/domain/repositories/role.repository.js';

export class UserUseCase {
    constructor(
        private _roleRepository: IRoleRepository,
        private _userRepository: IUserRepository,
    ) {}

    async executeGetById(id: number) {
        const user = await this._userRepository.getById(id);

        if (!user) {
            throw new AppError({
                statusCode: 404,
                message: 'User tidak ditemukan !',
            });
        }

        return user;
    }

    private async executeCheckPhoneNumberAvailability(id: number, phoneNumber: string) {
        const user = await this._userRepository.getByPhoneNumberExceptCurrentUserId(id, phoneNumber);

        if (user) {
            throw new AppError({
                statusCode: 409,
                message: `Nomor telepon dengan nomor ${phoneNumber} sudah digunakan !`,
            });
        }

        return user;
    }

    async executeGetUsers() {
        return await this._userRepository.get();
    }

    async executeUpdateUser(id: number, updateUserDto: UpdateUserDto, updatedBy: number) {
        const isRoleExists = await this._roleRepository.getById(updateUserDto.roleId);

        if (!isRoleExists) {
            throw new AppError({
                statusCode: 404,
                message: 'Id role tidak terdaftar !',
            });
        }

        await this.executeGetById(id);
        await this.executeCheckPhoneNumberAvailability(id, updateUserDto.phoneNumber);

        return await this._userRepository.update(id, updateUserDto, updatedBy);
    }

    async executeDeleteUser(id: number, deletedBy: number) {
        await this.executeGetById(id);

        return await this._userRepository.delete(id, deletedBy);
    }
}
