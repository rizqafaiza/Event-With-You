import * as adminService from '../services/adminService.js';

const STATUS_FILTER_VALID = ['pending', 'accepted', 'cancelled', 'semua'];
const STATUS_BARU_VALID = ['accepted', 'cancelled'];

function kirimGalat(res, error) {
    if (!error.statusCode) {
        console.error('Error admin:', error);
    }
    return res.status(error.statusCode || 500).json({
        message: error.statusCode ? error.message : 'Terjadi kesalahan pada server',
    });
}

export async function ambilDashboard(req, res) {
    try {
        const data = await adminService.ambilDashboard();
        return res.json(data);
    } catch (error) {
        return kirimGalat(res, error);
    }
}

export async function ambilDaftarPesanan(req, res) {
    try {
        const statusFilter = req.query.status || 'pending';

        if (!STATUS_FILTER_VALID.includes(statusFilter)) {
            return res.status(400).json({ message: 'Filter status tidak valid' });
        }

        const data = await adminService.ambilDaftarPesanan(statusFilter);
        return res.json({ data });
    } catch (error) {
        return kirimGalat(res, error);
    }
}

export async function ubahStatusPesanan(req, res) {
    try {
        const bookId = Number(req.params.bookId);
        const statusBaru = req.body.status;

        if (!Number.isInteger(bookId) || bookId < 1) {
            return res.status(400).json({ message: 'ID pesanan tidak valid' });
        }

        if (!STATUS_BARU_VALID.includes(statusBaru)) {
            return res.status(400).json({ message: "Status harus 'accepted' atau 'cancelled'" });
        }

        const data = await adminService.ubahStatusPesanan(bookId, statusBaru);
        return res.json({ message: 'Status pesanan berhasil diubah', data });
    } catch (error) {
        return kirimGalat(res, error);
    }
}