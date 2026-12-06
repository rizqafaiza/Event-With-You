import express from 'express';
import { requireLogin } from "../middleware/validateBooking.js";
import { GetRiwayat, CancelBooking } from '../controller/riwayatController.js';

const router = express.Router();

router.get('/',requireLogin,GetRiwayat);
router.patch('/:bookId/cancel', requireLogin, CancelBooking);

export default router;