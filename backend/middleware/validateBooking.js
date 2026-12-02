export function validateBooking(req,res,next){
    const {nama, telepon, tamu, tanggal} = req.body;

    if(!nama || !telepon || !tamu || tanggal){
        return res.status(400).json({
            message:"Kolom Belum Lengkap"
        });
    };

    if(typeof nama !=="string" || !/^[a-zA-Z]+(?: [\s'-]?[a-zA-Z]+)*$/.test(nama.trim()) ||
    typeof telepon!=="string" || !/^\d{10,15}$/.test(telepon)){
        return res.status(400).json({
            message:"Input Salah"
        });
    };

    if(!Number.isInteger(Number(tamu)) || Number(tamu) < 1){
        return res.status(400).json({
            message:"Input Salah"
        });
    };
    
    next();
}