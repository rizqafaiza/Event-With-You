import pool from '../config/db.js';

export async function createBooking(idUser, bookingData){
    const client=await pool.connect();

    try{
        await client.query("BEGIN");

        const {
            nama_pemesan,
            kontak_pemesan,
            id_kategori,
            id_paket,
            tanggal_acara,
            jumlah_tamu,
            note,
            tambahan
        } = bookingData;

        const jenisPaket = await client.query(
            `SELECT id_paket, harga_dasar, harga_pertamu
             FROM paket
             WHERE id_paket=$1`,
             [id_paket]
        );

        if(jenisPaket.rowCount===0){
            const error = new Error ("paket tidak ditemukan");
            error.statusCode = 404;
            throw error;
        }

        const paket= jenisPaket.rows[0];

        const hargaPaket = Number(paket.harga_dasar) + Number(paket.harga_pertamu) * Number(jumlah_tamu);

        const kategoriResult = await client.query(
            `SELECT id_kategori FROM kategori_acara WHERE id_kategori=$1`,
            [id_kategori]
        );

        if(kategoriResult.rowCount===0){
            const error = new Error("Kategori Acara Tidak Ditemukan");
            error.statusCode = 404;
            throw error;
        }

        const idTambahan = (tambahan || []).map(Number);

        if(idTambahan.some(id=>!Number.isInteger(id) || id<1 || id>3)){
            const error = new Error("ID Tambahan tidak valid");
            error.statusCode = 400;
            throw error;
        }

        let tambahanResult = {rows:[]};
        if(idTambahan.length > 0){
            tambahanResult=await client.query(
                `SELECT * FROM tambahan WHERE id_tambahan = ANY($1::INTEGER[])`,
                [idTambahan]
            );
        }

        if(tambahanResult.rows.length !== idTambahan.length){
            const error = new Error("Ada tambahan yang tidak ditemukan");
            error.statusCode = 404;
            throw error;
        }

        let totalTambahan=0;
        const detailTambahan = tambahanResult.rows.map(item => {
            const jumlah = item.per_tamu? Number(jumlah_tamu) : 1;
            
            totalTambahan+=jumlah * Number(item.harga_tambahan);

            return {
                id_tambahan:item.id_tambahan,
                jumlah: jumlah,
                harga_satuan: Number(item.harga_tambahan)
            };
        });

        const totalHarga = hargaPaket + totalTambahan;

        const bookResult = await client.query(
            `INSERT INTO book (id_user, status_book, nama_pemesan, kontak_pemesan)
             VALUES ($1, 'pending', $2, $3)
             RETURNING book_id`,
            [idUser, nama_pemesan, kontak_pemesan]
        );

        const bookId = bookResult.rows[0].book_id;

        const bookDetail = await client.query(
            `INSERT INTO book_detail (
                book_id,
                id_kategori,
                id_paket,
                tanggal_acara,
                jumlah_tamu,
                harga_paket,
                note
             )
             VALUES ($1, $2, $3, $4, $5, $6, $7)
             RETURNING detail_id`,
            [bookId, id_kategori, id_paket, tanggal_acara, jumlah_tamu, hargaPaket, note || null]
        );

        const detailId = bookDetail.rows[0].detail_id;

        for (const item of detailTambahan) {
            await client.query(
                `INSERT INTO tambahan_detail (
                    detail_id,
                    id_tambahan,
                    jumlah,
                    harga_satuan
                 )
                 VALUES ($1, $2, $3, $4)`,
                [
                    detailId,
                    item.id_tambahan,
                    item.jumlah,
                    item.harga_satuan
                ]
            );
        }

        await client.query("COMMIT");

        return {
            book_id: bookId,
            detail_id: detailId,
            harga_paket: hargaPaket,
            total_tambahan: totalTambahan,
            total_harga: totalHarga
        };
    } catch(error) {
        await client.query("ROLLBACK");
        throw error;
    }finally {
        client.release();
    }
}