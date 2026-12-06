import { useState, useEffect } from "react";
import BlueCircle from "../components/BlueCircle";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CardRiwayat from "../components/CardRiwayat";

export default function Riwayat(){
    return(
        <>
            <Navbar></Navbar>
            <CardRiwayat></CardRiwayat>
            <Footer></Footer>
        </>
    )
}

