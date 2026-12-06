import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import authRoutes from './routes/authRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js';
import galeriRoutes from './routes/galeriRoutes.js';
<<<<<<< HEAD
import adminRoutes from './routes/adminRoutes.js';
=======
import riwayatRoutes from './routes/riwayatRoutes.js'
>>>>>>> 1d36cbadaebab181682e9ca1f659161c34bb18ba

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/booking', bookingRoutes);
app.use('/api/riwayat', riwayatRoutes);
app.use('/api/galeri', galeriRoutes);
app.use('/api/admin', adminRoutes);

app.get('/', (req, res) => {
  res.send('Backend Event With You berjalan!');
});

app.listen(PORT, (err) => {
  if (err) {
    console.error('Gagal menjalankan server:', err.message);
    process.exit(1);
  }
  console.log(`Server berjalan di http://localhost:${PORT}`);
});