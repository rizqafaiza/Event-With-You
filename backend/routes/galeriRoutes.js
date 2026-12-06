import express from 'express';
import pool from '../config/db.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT p.id_portofolio, p.judul, p.deskripsi, k.kategori
      FROM portofolio p
      JOIN kategori_acara k ON p.id_kategori = k.id_kategori
      ORDER BY p.id_portofolio
    `);

    const grup = {};

    result.rows.forEach((row) => {
      const id = row.kategori === 'Ulang Tahun' ? 'ulangtahun' : row.kategori.toLowerCase();

      if (!grup[id]) {
        grup[id] = {
          id,
          judul: row.kategori,
          filter: id,
          foto: [],
        };
      }

      grup[id].foto.push({
        judul: row.judul,
        deskripsi: row.deskripsi,
        alt: row.judul || row.deskripsi || 'Portofolio Event',
      });
    });

    res.json(Object.values(grup));
  } catch (err) {
    console.error('Error ambil galeri:', err);
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
});

export default router;
