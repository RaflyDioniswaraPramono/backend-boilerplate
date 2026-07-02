import { RoleDrizzle } from '@/infrastructure/database/drizzle/role.drizzle.js';
import { UserDrizzle } from '@/infrastructure/database/drizzle/user.drizzle.js';
import { UserUseCase } from '@/usecase/user.usecase.js';
import { Router } from 'express';
import { UserController } from '../controllers/user.controller.js';
import { auth } from '@/infrastructure/middleware/auth.middleware.js';
import { catchAsync } from '@/package/utility/catch.js';

const router = Router();

const roleRepository = new RoleDrizzle();
const userRepository = new UserDrizzle();

const userUseCase = new UserUseCase(roleRepository, userRepository);
const userController = new UserController(userUseCase);

router.get('/users', auth, catchAsync(userController.getAllUser.bind(userController)));
router.get('/users/:id', auth, catchAsync(userController.getUserById.bind(userController)));
router.put('/users/:id', auth, catchAsync(userController.updateUser.bind(userController)));
router.delete('/users/:id', auth, catchAsync(userController.deleteUser.bind(userController)));

export default router;
