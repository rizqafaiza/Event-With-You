import pool from '../config/db.js';

export async function requireAdmin(req, res, next) {
    try {
        const hasil = await pool.query(
            'SELECT role_user FROM users WHERE id_user = $1',
            [req.user.id_user]
        );

        if (hasil.rowCount === 0 || hasil.rows[0].role_user !== 'admin') {
            return res.status(403).json({ message: 'Akses ditolak: halaman ini khusus admin' });
        }

        next();
    } catch (error) {
        console.error('Error requireAdmin:', error);
        return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
    }
}