import pool from '../config/db.js'

export async function GetRiwayat(idUser){
    try{
        const result = await pool.query(
            `SELECT
            b.book_id,
            b.tanggal_book,
            b.status_book,
            b.nama_pemesan,
            b.kontak_pemesan,
            bd.detail_id,
            bd.tanggal_acara,
            bd.jumlah_tamu,
            bd.harga_paket,
            bd.note,
            p.jenis AS nama_paket,
            k.kategori AS jenis_acara
            FROM book b
            JOIN book_detail bd ON b.book_id = bd.book_id
            JOIN paket p ON bd.id_paket = p.id_paket
            JOIN kategori_acara k ON bd.id_kategori = k.id_kategori
            WHERE b.id_user = $1
            ORDER BY b.tanggal_book DESC`,
            [idUser]
    );

    if(result.rowCount===0){
        return [];
    }

    const tambahan = await pool.query(
        `SELECT 
            bd.book_id, 
            t.id_tambahan,
            td.jumlah,
            td.harga_satuan,
            (td.jumlah * td.harga_satuan) AS subtotal
        FROM book b
        JOIN book_detail bd ON b.book_id = bd.book_id
        JOIN tambahan_detail td ON bd.detail_id = td.detail_id
        JOIN tambahan t ON t.id_tambahan = td.id_tambahan
        WHERE b.id_user = $1`, [idUser]
    );

    const pembayaran = await pool.query(
        `SELECT
            b.book_id,
            py.status_pembayaran,
            py.metode,
            py.tanggal_pembayaran
        FROM book b
        LEFT JOIN pembayaran py ON b.book_id = py.book_id
        WHERE b.id_user = $1`,
        [idUser]
    );

    return result.rows.map((item) => {
            const daftarTambahan = tambahan.rows.filter(
                (t) =>
                    t.book_id === item.book_id &&
                    t.detail_id === item.detail_id
            );

            const dataPembayaran = pembayaran.rows.filter(
                (p) => p.book_id === item.book_id
            );

            const totalTambahan = daftarTambahan.reduce(
                (total, t) => total + Number(t.subtotal),
                0
            );

            return {
                ...item,
                tambahan: daftarTambahan,
                total_tambahan: totalTambahan,
                total_harga: Number(item.harga_paket) + totalTambahan,
                pembayaran: dataPembayaran
            };
        });

    } catch (error) {
        throw error;
    }
}

export async function CancelBooking(bookId, idUser) {
    const result = await pool.query(
        `UPDATE book
         SET status_book = 'cancelled'
         WHERE book_id = $1
         AND id_user = $2
         AND status_book = 'pending'
         RETURNING book_id`,
        [bookId, idUser]
    );

    if (result.rowCount === 0) {
        throw new Error(
            'Booking tidak ditemukan atau tidak dapat dibatalkan.'
        );
    }

    return result.rows[0];
}