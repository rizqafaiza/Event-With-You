import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import authRoutes from './routes/authRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js';
import galeriRoutes from './routes/galeriRoutes.js';
import riwayatRoutes from './routes/riwayatRoutes.js'

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/booking', bookingRoutes);
app.use('/api/riwayat', riwayatRoutes);
app.use('/api/galeri', galeriRoutes);

app.get('/', (req, res) => {
  res.send('Backend Event With You berjalan!');
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
