import express from 'express';
import { requireLogin } from '../middleware/validateBooking.js';
import { requireAdmin } from '../middleware/requireAdmin.js';
import {
    ambilDashboard,
    ambilDaftarPesanan,
    ubahStatusPesanan,
} from '../controller/adminController.js';

const router = express.Router();

router.use(requireLogin, requireAdmin);

router.get('/dashboard', ambilDashboard);
router.get('/pesanan', ambilDaftarPesanan);
router.patch('/pesanan/:bookId/status', ubahStatusPesanan);

export default router;