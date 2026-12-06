
export default function FormPembayaran({ booking, onClose }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">

                <div className="flex justify-between">
                    <h2 className="text-xl font-bold">
                        Form Pembayaran
                    </h2>

                    <button onClick={onClose} type="button">
                        ✕
                    </button>
                </div>

                <div className="mt-5 space-y-3">
                    <p>
                        ID Booking: {booking.book_id}
                    </p>

                    <p>
                        Status Pembayaran: {
                            booking.pembayaran?.[0]?.status_pembayaran
                            || "Belum ada pembayaran"
                        }
                    </p>

                    <p>
                        Total Pembayaran: {
                            new Intl.NumberFormat("id-ID", {
                                style: "currency",
                                currency: "IDR",
                                maximumFractionDigits: 0
                            }).format(booking.total_harga)
                        }
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 rounded-lg bg-gray-700 px-5 py-2 text-white"
                >
                    Tutup
                </button>
            </div>
        </div>
    );
}
