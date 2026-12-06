import { useEffect, useState } from "react";
import FormPembayaran from "./FormPembayaran";

function formatRupiah (angka){
    return new Intl.NumberFormat("id-ID",
        {style: "currency", 
         currency: "IDR",
         maximumFractionDigits: 0}
    ).format(angka);
}

function formatTanggal(tanggal){
    return new Date(tanggal).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
}

const statusPesanan={
    pending: 'Menunggu Konfirmasi',
    cancelled: 'Dibatalkan',
    accepted: 'Diterima'
};

const statusStyle={
    pending: 'text-yellow-600 bg-yellow-100',
    cancelled: 'text-red-600 bg-red-100',
    accepted: 'text-green-600 bg-green-100',
}


export default function CardRiwayat(){
    const [riwayat, setRiwayat] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [pembayaran, setPembayaran] = useState(null);

    useEffect(()=>{
        async function FetchRiwayat(){
            // try{
            //     const token = localStorage.getItem('token');

            //     if(!token){
            //         setError("Kamu Belum Log-In Nih, Masuk ke Akunmu Dulu Yuk!");
            //         setLoading(false);
            //         return;
            //     }

            //     const response = await  fetch(
            //         `${import.meta.env.VITE_SERVER_URL}/api/riwayat`,
            //         {
            //             method: "GET",
            //             headers: {
            //                 Authorization: `Bearer ${token}` 
            //             }
            //         }
            //     );

            //     const result = await response.json();

            //     if (!response.ok) {
            //         if (response.status === 401) {
            //             setError("Kamu Belum Log-In Nih, Masuk ke Akunmu Dulu Yuk!");
            //             return;
            //         }

            //         throw new Error(result.message || "Gagal mengambil riwayat");
            //     }

            //     setRiwayat(result.data);
            // } catch(error) {
            //     setError(error.message || "Terjadi Kesalahan");
            // } finally {
            //     setLoading(false);
            // }

            const token = localStorage.getItem('token');

console.log("Token:", token);
console.log("URL:", `${import.meta.env.VITE_SERVER_URL}/api/riwayat`);

try {
    const response = await fetch(
        `${import.meta.env.VITE_SERVER_URL}/api/riwayat`,
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    console.log("Status HTTP:", response.status);

    const result = await response.json();
    console.log("Respons backend:", result);

    if (!response.ok) {
        throw new Error(result.message || `HTTP Error ${response.status}`);
    }

    setRiwayat(result.data || []);
} catch (error) {
    console.error("Gagal mengambil riwayat:", error);
    setError(error.message);
} finally {
    setLoading(false);
}
        }

        FetchRiwayat();
    }, []);

    async function handleClick(e) {
        if (e.status_book === 'pending') {
            const konfirmasi = window.confirm(
                'Apakah kamu ingin membatalkan pesanan ini?'
            );

            if (!konfirmasi) return;

            try {
                const token = localStorage.getItem('token');

                const response = await fetch(
                    `${import.meta.env.VITE_SERVER_URL}/api/riwayat/${e.book_id}/cancel`,
                    {
                        method: "PATCH",
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem('token')}`
                        }
                    }
                );

                const result = await response.json();

                console.log("Status PATCH:", response.status);
                console.log("Respons PATCH:", result);

                if (!response.ok) {
                    throw new Error(result.error || result.message || "Gagal membatalkan booking");
                }

                setRiwayat((sebelumnya) =>
                    sebelumnya.map((booking) =>
                        booking.book_id === e.book_id
                            ? { ...booking, status_book: 'cancelled' }
                            : booking
                    )
                );

            } catch (error) {
                console.error("Error mengambil riwayat:", error);
                setError(error.message);
            } finally {
                setLoading(false);
            }

            return;
        }

        if (e.status_book === 'accepted') {
            setPembayaran(e);
        }
    }

    return (
        <div className="min-h-screen w-screen flex flex-col items-center">
            <h1 className="font-bold text-center text-3xl mb-10 text-black">Riwayat Pemesanan</h1>

            {loading && (
                <p className="text-center text-xl text-gray-600">Memuat riwayat</p>
            )}

            {!loading && error && (
                <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 text-center shadow-md">
                    <p className="font-bold text-black">
                        {error}
                    </p>
                </div>
            )}

            {!loading && !error && riwayat.length===0 && (
                <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 text-center shadow-md">
                    <p className="font-bold text-black">
                        Belum ada riwayat pemesanan nih. Pesan sekarang yuk
                    </p>
                </div>
            )}

            {!loading && !error && riwayat.length > 0 && (
                <div className="w-9/10 flex flex-col items-center">
                    {riwayat.map((e)=>(
                        <div key={e.detail_id}
                            className="bg-white rounded-2xl shadow z-1 w-9/10 p-5 mb-5">
                            <div className="flex items-center justify-between">
                                <h2 className="font-bold text-xl">{e.jenis_acara}</h2>
                                <p className={`rounded-full px-3 py-1 font-semibold ${statusStyle[e.status_book]}`}>
                                    {statusPesanan[e.status_book]}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-5">
                                <p>Nama Pemesan: <b>{e.nama_pemesan}</b></p>
                                <p>Nomor Telepon: <b>{e.kontak_pemesan}</b></p>
                                <p>Paket: <b>{e.nama_paket}</b></p>
                                <p>Tanggal Acara: <b>{formatTanggal(e.tanggal_acara)}</b></p>
                                <p>Jumlah Tamu: <b>{e.jumlah_tamu} orang</b></p>
                                <p>Tanggal Pesanan: <b>{formatTanggal(e.tanggal_book)}</b></p>
                            </div>

                            {/* Tambahan */}
                            <div className="mt-5 border-t pt-5">
                                <h3 className="mb-3 font-bold text-black">
                                    Tambahan
                                </h3>

                                {e.tambahan.length > 0 ? (
                                    e.tambahan.map((tambahan) => (
                                        <div key={tambahan.id_tambahan}>
                                            <span>
                                                {tambahan.nama_tambahan} (x{tambahan.jumlah})
                                            </span>

                                            <span>
                                                {formatRupiah(tambahan.subtotal)}
                                            </span>
                                        </div>
                                    ))
                                ) : (
                                    <p>Tidak ada tambahan.</p>
                                )}
                            </div>

                            {/* Catatan */}
                            {e.note && (
                                <div className="mt-5">
                                    <p>Catatan</p>
                                    <p>{e.note}</p>
                                </div>
                            )}

                            <div className="mt-5 border-t pt-5">
                                <div className="flex justify-between">
                                    <span>Harga Paket</span>
                                    <span>{formatRupiah(e.harga_paket)}</span>
                                </div>

                                <div className="mt-2 flex justify-between">
                                    <span>Harga Tambahan</span>
                                    <span>{formatRupiah(e.total_tambahan)}</span>
                                </div>

                                <div className="mt-4 flex justify-between text-lg font-bold">
                                    <span>Total Harga</span>
                                    <span>{formatRupiah(e.total_harga)}</span>
                                </div>
                            </div>

                            {/* Tombol berdasarkan status */}
                            <div className="mt-6 flex justify-end">

                                {(e.status_book === "pending" ||
                                  e.status_book === "accepted") && (
                                    <button
                                        type="button"
                                        onClick={() => handleClick(e)}
                                        className={`rounded-lg px-5 py-2 font-semibold text-white ${
                                            e.status_book === "pending"
                                                ? "bg-red-600 hover:bg-red-700"
                                                : "bg-blue-600 hover:bg-blue-700"
                                        }`}
                                    >
                                        {e.status_book === "pending"
                                            ? "Batalkan Booking"
                                            : "Lakukan Pembayaran"}
                                    </button>
                                )}

                            </div>
                        </div>
                        
                    ))}
                </div>
            )}

            {/* Form pembayaran */}
            {pembayaran && (
                <FormPembayaran
                    booking={pembayaran}
                    onClose={() => setPembayaran(null)}
                />
            )}
        </div>
    )
}