import express from 'express';
import { requireLogin, validateBooking } from '../middleware/validateBooking.js';
import { createBooking } from '../controller/bookingController.js';

const router=express.Router();

router.post('/', requireLogin, validateBooking, createBooking);

export default router;