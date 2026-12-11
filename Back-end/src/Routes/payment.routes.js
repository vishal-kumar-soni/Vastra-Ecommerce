import { Router } from 'express';
const router = Router();
import { createOrder, verifyPayment } from '../Controllers/payment.controller.js';


router.post('/create-order', createOrder)
router.post('/verify-payment',  verifyPayment)

export default router
