import { Router } from 'express';
import { RoleUseCase } from '@/usecase/role.usecase.js';
import { RoleController } from '../controllers/role.controller.js';
import { RoleDrizzle } from '@/infrastructure/database/drizzle/role.drizzle.js';
import { catchAsync } from '@/package/utility/catch.js';
import { auth } from '@/infrastructure/middleware/auth.middleware.js';

const router = Router();

const roleRepository = new RoleDrizzle();
const roleUseCase = new RoleUseCase(roleRepository);
const roleController = new RoleController(roleUseCase);

router.post('/roles', auth, catchAsync(roleController.createRole.bind(roleController)));
router.get('/roles', auth, catchAsync(roleController.getAllRoles.bind(roleController)));
router.get('/roles/:id', auth, catchAsync(roleController.getRoleById.bind(roleController)));
router.put('/roles/:id', auth, catchAsync(roleController.updateRole.bind(roleController)));
router.delete('/roles/:id', auth, catchAsync(roleController.deleteRole.bind(roleController)));

export default router;
