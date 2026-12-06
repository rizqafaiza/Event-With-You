import pool from '../config/db.js';

const queryPesananLengkap = `
    SELECT
        book.book_id,
        book.tanggal_book,
        book.status_book,
        book.nama_pemesan,
        book.kontak_pemesan,
        users.email AS email_akun,
        kategori_acara.kategori,
        paket.jenis AS jenis_paket,
        to_char(book_detail.tanggal_acara, 'YYYY-MM-DD') AS tanggal_acara,
        book_detail.jumlah_tamu,
        book_detail.note,
        book_detail.harga_paket + COALESCE(ringkasan_tambahan.total_tambahan, 0) AS total_harga,
        COALESCE(ringkasan_tambahan.daftar_nama_tambahan, ARRAY[]::TEXT[]) AS daftar_nama_tambahan
    FROM book
    JOIN users ON users.id_user = book.id_user
    JOIN book_detail ON book_detail.book_id = book.book_id
    JOIN kategori_acara ON kategori_acara.id_kategori = book_detail.id_kategori
    JOIN paket ON paket.id_paket = book_detail.id_paket
    LEFT JOIN (
        SELECT
            tambahan_detail.detail_id,
            SUM(tambahan_detail.jumlah * tambahan_detail.harga_satuan) AS total_tambahan,
            ARRAY_AGG(tambahan.nama_tambahan ORDER BY tambahan.id_tambahan) AS daftar_nama_tambahan
        FROM tambahan_detail
        JOIN tambahan ON tambahan.id_tambahan = tambahan_detail.id_tambahan
        GROUP BY tambahan_detail.detail_id
    ) AS ringkasan_tambahan ON ringkasan_tambahan.detail_id = book_detail.detail_id
`;

function rapikanPesanan(baris) {
    return {
        ...baris,
        total_harga: Number(baris.total_harga),
        jumlah_tamu: Number(baris.jumlah_tamu),
    };
}

export async function ambilDashboard() {
    const ringkasanStatus = await pool.query(`
        SELECT
            COUNT(*) AS total_pesanan,
            COUNT(*) FILTER (WHERE status_book = 'pending') AS jumlah_menunggu,
            COUNT(*) FILTER (WHERE status_book = 'accepted') AS jumlah_diterima,
            COUNT(*) FILTER (WHERE status_book = 'cancelled') AS jumlah_dibatalkan
        FROM book
    `);

    const pendapatan = await pool.query(`
        SELECT COALESCE(SUM(total_harga), 0) AS total_pendapatan
        FROM (${queryPesananLengkap}) AS pesanan_lengkap
        WHERE status_book = 'accepted'
    `);

    const pesananPerKategori = await pool.query(`
        SELECT
            kategori_acara.kategori,
            COUNT(book.book_id) AS jumlah_pesanan
        FROM kategori_acara
        LEFT JOIN book_detail ON book_detail.id_kategori = kategori_acara.id_kategori
        LEFT JOIN book ON book.book_id = book_detail.book_id AND book.status_book <> 'cancelled'
        GROUP BY kategori_acara.id_kategori, kategori_acara.kategori
        ORDER BY kategori_acara.id_kategori
    `);

    const pesananTerbaru = await pool.query(`
        SELECT * FROM (${queryPesananLengkap}) AS pesanan_lengkap
        ORDER BY tanggal_book DESC
        LIMIT 5
    `);

    const status = ringkasanStatus.rows[0];

    return {
        ringkasan: {
            total_pesanan: Number(status.total_pesanan),
            jumlah_menunggu: Number(status.jumlah_menunggu),
            jumlah_diterima: Number(status.jumlah_diterima),
            jumlah_dibatalkan: Number(status.jumlah_dibatalkan),
            total_pendapatan: Number(pendapatan.rows[0].total_pendapatan),
        },
        pesanan_per_kategori: pesananPerKategori.rows.map((baris) => ({
            kategori: baris.kategori,
            jumlah_pesanan: Number(baris.jumlah_pesanan),
        })),
        pesanan_terbaru: pesananTerbaru.rows.map(rapikanPesanan),
    };
}

export async function ambilDaftarPesanan(statusFilter) {
    const nilaiParameter = [];
    let kondisiStatus = '';

    if (statusFilter !== 'semua') {
        nilaiParameter.push(statusFilter);
        kondisiStatus = 'WHERE status_book = $1';
    }

    const hasil = await pool.query(
        `SELECT * FROM (${queryPesananLengkap}) AS pesanan_lengkap
         ${kondisiStatus}
         ORDER BY tanggal_acara ASC, tanggal_book ASC`,
        nilaiParameter
    );

    return hasil.rows.map(rapikanPesanan);
}

export async function ubahStatusPesanan(bookId, statusBaru) {
    const hasil = await pool.query(
        `UPDATE book
         SET status_book = $1
         WHERE book_id = $2 AND status_book = 'pending'
         RETURNING book_id, status_book`,
        [statusBaru, bookId]
    );

    if (hasil.rowCount > 0) {
        return hasil.rows[0];
    }

    const pesananAda = await pool.query(
        'SELECT status_book FROM book WHERE book_id = $1',
        [bookId]
    );

    if (pesananAda.rowCount === 0) {
        const error = new Error('Pesanan tidak ditemukan');
        error.statusCode = 404;
        throw error;
    }

    const error = new Error(`Pesanan ini sudah berstatus ${pesananAda.rows[0].status_book}`);
    error.statusCode = 409;
    throw error;
}