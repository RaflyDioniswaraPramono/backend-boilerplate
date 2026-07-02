import { AuthDrizzle } from '@/infrastructure/database/drizzle/auth.drizzle.js';
import { RoleDrizzle } from '@/infrastructure/database/drizzle/role.drizzle.js';
import { UserDrizzle } from '@/infrastructure/database/drizzle/user.drizzle.js';
import { AuthUseCase } from '@/usecase/auth.usecase.js';
import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller.js';
import { catchAsync } from '@/package/utility/catch.js';
import { auth } from '@/infrastructure/middleware/auth.middleware.js';

const router = Router();

const roleRepository = new RoleDrizzle();
const userRepository = new UserDrizzle();
const authRepository = new AuthDrizzle();

const authUseCase = new AuthUseCase(roleRepository, userRepository, authRepository);
const authController = new AuthController(authUseCase);

router.post('/signup', auth, catchAsync(authController.signUp.bind(authController)));
router.post('/signin', catchAsync(authController.signIn.bind(authController)));

export default router;
