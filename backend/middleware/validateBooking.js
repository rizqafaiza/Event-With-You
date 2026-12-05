import jwt from 'jsonwebtoken';

export function requireLogin(req,res,next){
    const header = req.headers.authorization || "";

    const token = header.startsWith('Bearer') ? header.slice(7) : null;

    if(!token){
        return res.status(401).json({message: "Anda Belum Log-In"});
    }

    try{
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch(error) {
        return res.status(401).json({message: "Token tidak valid atau kedaluwarsa"});
    }
}

export function validateBooking(req,res,next){
    const {nama, telepon, tamu, tanggal} = req.body;

    if(!nama || !telepon || !tamu || !tanggal){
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