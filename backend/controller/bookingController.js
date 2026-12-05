import * as bookingService from '../services/bookingService.js'

export async function  createBooking(req, res){
    try{
        const idUser=req.user.id_user;
        const bookingData = {
            nama_pemesan: req.body.nama,
            kontak_pemesan: req.body.telepon,
            id_kategori: Number(req.body.jenis),
            id_paket: Number(req.body.tingkat),
            tanggal_acara: req.body.tanggal,
            jumlah_tamu: Number(req.body.tamu),
            note: req.body.note,
            tambahan: req.body.tambahan
        };

        const result = await bookingService.createBooking(idUser,bookingData);

        return res.status(201).json({
            message: "pesanan berhasil dibuat",
            data: result
        });
    } catch (error){
        return res.status(error.statusCode || 500).json({
        message: error.message || "Terjadi kesalahan saat melakukan pemesanan"
        });
    }
}