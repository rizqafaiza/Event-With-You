import {useState, useRef} from 'react'
import FormKalkulator from '../components/FormKalkulator'
import FormBooking from '../components/FormBooking'
import EstimasiBiaya from '../components/EstimasiBiaya'
import BlueCircle from '../components/BlueCircle';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Pemesanan(){
    const bookingRef = useRef(null);

    const [data, setData] = useState({
        jenis:"1",
        tingkat:"1",
        tamu:"50",
        tambahan:[]
    });

    const [booking, setBooking] = useState({
        nama:"",
        telepon:"",
        jenis:"",
        tingkat:"",
        tamu:"50",
        tanggal:"",
        tambahan:[],
        note:""
    });

    function gunakanEstimasi(){
        setBooking({
            ...booking,
            jenis: data.jenis,
            tingkat: data.tingkat,
            tamu: data.tamu,
            tambahan: data.tambahan
        });

        bookingRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    async function handleSubmit(e){
        e.preventDefault();

        try{
            const token = localStorage.getItem('token');

            if(!token){
                alert("Log-in diperlukan");
                return;
            }

            const response = await fetch(
                `${import.meta.env.VITE_SERVER_URL}/api/booking`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify(booking)
                }
            );

            const result = await response.json();

            if(!response.ok){
                throw new Error(result.message || "booking gagal");
            }

            alert("Pesanan Berhasil Dibuat");

            setBooking({
                nama: "",
                telepon: "",
                jenis: "",
                tingkat: "",
                tamu: "50",
                tanggal: "",
                tambahan: [],
                note: ""
            });
        } catch(error) {
            alert(error.message || "Terjadi kesalahan saat membuat pesanan");
        }
    }

    return(
        <>
            <Navbar></Navbar>
            <BlueCircle vertikal={"top-20"} horizontal={"left-1"} size={60} mdsize={95} />
            <FormKalkulator data={data} setData={setData} />
            <BlueCircle vertikal={"-bottom-3"} horizontal={"right-1"} size={60} mdsize={95} />
            <EstimasiBiaya data={data} gunakanEstimasi={gunakanEstimasi} />
            <BlueCircle vertikal={"-bottom-170"} horizontal={"left-1"} size={60} mdsize={95} />
            <div ref={bookingRef}>
                <FormBooking booking={booking} setBooking={setBooking} handleSubmit={handleSubmit} />
            </div>
            <BlueCircle vertikal={"-bottom-340"} horizontal={"right-1"} size={60} mdsize={95} />
            <br/>
            <Footer></Footer>
        </>
    )

}