import * as riwayatService from "../services/riwayatService.js";

// export async function GetRiwayat(req,res){
//     try {
//         const idUser = req.user.id_user;

//         const data = await riwayatService.GetRiwayat(idUser);

//         return res.status(200).json({
//             message: 'Berhasil mengambil riwayat pemesanan',
//             data
//         });
//     } catch (error) {
//         return res.status(500).json({
//             message: 'Gagal mengambil riwayat pemesanan'
//         });
//     }
// }

export async function GetRiwayat(req, res) {
    try {
        const idUser = req.user.id_user;

        const data = await riwayatService.GetRiwayat(idUser);

        return res.status(200).json({
            message: 'Berhasil mengambil riwayat pemesanan',
            data
        });

    } catch (error) {
        console.error("ERROR GET RIWAYAT:", error);

        return res.status(500).json({
            message: 'Gagal mengambil riwayat pemesanan',
            error: error.message
        });
    }
}

export async function CancelBooking(req, res) {
    try {
        const { bookId } = req.params;
        const idUser = req.user.id_user;

        const data = await riwayatService.CancelBooking(bookId, idUser);

        return res.status(200).json({
            message: 'Booking berhasil dibatalkan',
            data
        });

   } catch (error) {
    console.error("ERROR GET RIWAYAT:", error);

    return res.status(500).json({
        message: "Gagal mengambil riwayat pemesanan",
        error: error.message
    });
}
}
