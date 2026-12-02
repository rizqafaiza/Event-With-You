import express from 'express';
import { validateBooking } from '../middleware/validateBooking';
import { createBooking } from '../controller/bookingController';

const router=express.Router();

router.post('/', validateBooking, createBooking);

export default router;