import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import pool from '../config/db.js';

const router = express.Router();

// REGISTER (dengan kolom nama)
router.post('/register', async (req, res) => {
  const { nama, email, password, alamat } = req.body;

  if (!nama || !email || !password || !alamat) {
    return res.status(400).json({
      message: 'Semua field (nama, email, password, alamat) wajib diisi!',
    });
  }

  try {
    const existingUser = await pool.query(
      'SELECT id_user FROM users WHERE email = $1',
      [email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(400).json({ message: 'Email sudah terdaftar!' });
    }

    const saltRounds = 10;
    const password_hash = await bcrypt.hash(password, saltRounds);

    const newUser = await pool.query(
      'INSERT INTO users (nama, email, password_hash, alamat) VALUES ($1, $2, $3, $4) RETURNING id_user, nama, email, alamat',
      [nama, email, password_hash, alamat]
    );

    res.status(201).json({
      message: 'Registrasi berhasil!',
      user: newUser.rows[0],
    });
  } catch (err) {
    console.error('Error register:', err);
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
});

// LOGIN
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email dan password wajib diisi!' });
  }

  try {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [
      email,
    ]);

    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Email atau password salah!' });
    }

    const user = result.rows[0];
    const isMatch = await bcrypt.compare(password, user.password_hash);

    if (!isMatch) {
      return res.status(401).json({ message: 'Email atau password salah!' });
    }

    const token = jwt.sign(
      { id_user: user.id_user, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({
      message: 'Login berhasil!',
      token,
      user: {
        id_user: user.id_user,
        nama: user.nama,
        email: user.email,
        alamat: user.alamat,
        role_user: user.role_user,
      },
    });
  } catch (err) {
    console.error('Error login:', err);
    res.status(500).json({ message: 'Terjadi kesalahan pada server' });
  }
});

export default router;