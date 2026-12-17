import { Router } from 'express';
const router = Router();
import { login, registerUser, logout, refreshToken } from '../Controllers/user.controller.js';
import isAdmin from '../Middleware/isAdmin.middleware.js';


router.post('/login',isAdmin, login)
router.post('/logout',  logout)
router.post('/signup',registerUser);
router.post('/refresh-token',refreshToken);

export default router
