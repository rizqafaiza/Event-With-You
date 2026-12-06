import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import pernikahan1 from "../assets/images/pernikahan1.png";
import pernikahan2 from "../assets/images/pernikahan2.png";
import pernikahan3 from "../assets/images/pernikahan3.png";
import pernikahan4 from "../assets/images/pernikahan4.png";
import pernikahan5 from "../assets/images/pernikahan5.png";
import pernikahan6 from "../assets/images/pernikahan6.png";
import pernikahan7 from "../assets/images/pernikahan7.png";
import pernikahan8 from "../assets/images/pernikahan8.png";

import ulangtahun1 from "../assets/images/ulangtahun1.png";
import ulangtahun2 from "../assets/images/ulangtahun2.png";
import ulangtahun3 from "../assets/images/ulangtahun3.png";
import ulangtahun4 from "../assets/images/ulangtahun4.png";
import ulangtahun5 from "../assets/images/ulangtahun5.png";
import ulangtahun6 from "../assets/images/ulangtahun6.png";
import ulangtahun7 from "../assets/images/ulangtahun7.png";
import ulangtahun8 from "../assets/images/ulangtahun8.png";

import seminar1 from "../assets/images/seminar1.png";
import seminar2 from "../assets/images/seminar2.png";
import seminar3 from "../assets/images/seminar3.png";
import seminar4 from "../assets/images/seminar4.png";
import seminar5 from "../assets/images/seminar5.png";
import seminar6 from "../assets/images/seminar6.png";
import seminar7 from "../assets/images/seminar7.png";
import seminar8 from "../assets/images/seminar8.png";

import perusahaan1 from "../assets/images/perusahaan1.png";
import perusahaan2 from "../assets/images/perusahaan2.png";
import perusahaan3 from "../assets/images/perusahaan3.png";
import perusahaan4 from "../assets/images/perusahaan4.png";
import perusahaan5 from "../assets/images/perusahaan5.png";
import perusahaan6 from "../assets/images/perusahaan6.png";
import perusahaan7 from "../assets/images/perusahaan7.png";
import perusahaan8 from "../assets/images/perusahaan8.png";

const API_URL = `${import.meta.env.VITE_SERVER_URL}/api/galeri`;

const daftarFilter = [
  { id: "semua", nama: "Semua" },
  { id: "pernikahan", nama: "Pernikahan" },
  { id: "ulangtahun", nama: "Ulang Tahun" },
  { id: "seminar", nama: "Seminar" },
  { id: "perusahaan", nama: "Perusahaan" },
];

const daftarFoto = {
  pernikahan: [pernikahan1, pernikahan2, pernikahan3, pernikahan4, pernikahan5, pernikahan6, pernikahan7, pernikahan8],
  ulangtahun: [ulangtahun1, ulangtahun2, ulangtahun3, ulangtahun4, ulangtahun5, ulangtahun6, ulangtahun7, ulangtahun8],
  seminar: [seminar1, seminar2, seminar3, seminar4, seminar5, seminar6, seminar7, seminar8],
  perusahaan: [perusahaan1, perusahaan2, perusahaan3, perusahaan4, perusahaan5, perusahaan6, perusahaan7, perusahaan8],
};

function Gallery() {
  const [filterAktif, setFilterAktif] = useState("semua");
  const [fotoTerpilih, setFotoTerpilih] = useState(null);
  const [daftarGaleri, setDaftarGaleri] = useState([]);
  const [gagalMemuat, setGagalMemuat] = useState(false);
  const [sedangMemuat, setSedangMemuat] = useState(true);

  useEffect(() => {
    async function ambilGaleri() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Gagal mengambil data galeri");
        }

        const data = await response.json();
        setDaftarGaleri(data);
      } catch (error) {
        console.error("Error mengambil galeri:", error);
        setGagalMemuat(true);
      } finally {
        setSedangMemuat(false);
      }
    }

    ambilGaleri();
  }, []);

  useEffect(() => {
    function tutupDenganEscape(event) {
      if (event.key === "Escape") {
        setFotoTerpilih(null);
      }
    }

    window.addEventListener("keydown", tutupDenganEscape);

    return () => {
      window.removeEventListener("keydown", tutupDenganEscape);
    };
  }, []);

  const galeriTampil = daftarGaleri
    .filter((kategori) => filterAktif === "semua" || kategori.filter === filterAktif)
    .map((kategori) => ({
      ...kategori,
      foto: daftarFoto[kategori.filter] || [],
    }));

  return (
    <div className="min-h-screen bg-[#fffefb] text-[#1c1c24]">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-16">
        <section className="mb-14 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#8999a8]">
            Our Memories
          </p>

          <h1 className="mb-5 text-4xl font-bold md:text-5xl">Portofolio Kami</h1>

          <p className="mx-auto max-w-2xl text-[#777780]">
            Setiap momen memiliki cerita. Lihat berbagai acara yang telah kami abadikan bersama Event With You.
          </p>
        </section>

        <section>
          <div className="mb-10 flex flex-wrap justify-center gap-3">
            {daftarFilter.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setFilterAktif(filter.id)}
                className={`rounded-full px-6 py-2 text-sm transition ${
                  filterAktif === filter.id
                    ? "bg-[#1c1c24] text-white"
                    : "border border-[#c8d1d9] text-[#55555e] hover:bg-[#c8d1d9]"
                }`}
              >
                {filter.nama}
              </button>
            ))}
          </div>

          {sedangMemuat && <p className="py-16 text-center text-[#777780]">Memuat galeri...</p>}

          {!sedangMemuat && gagalMemuat && (
            <p className="py-16 text-center text-[#777780]">
              Galeri belum bisa dimuat. Pastikan backend sudah berjalan.
            </p>
          )}

          {!sedangMemuat && !gagalMemuat && galeriTampil.length === 0 && (
            <p className="py-16 text-center text-[#777780]">Belum ada data portofolio.</p>
          )}

          {!sedangMemuat && !gagalMemuat && galeriTampil.length > 0 && (
            <div className="space-y-16">
              {galeriTampil.map((kategori) => (
                <div key={kategori.id}>
                  <div className="mb-6">
                    <h2 className="text-2xl font-semibold">{kategori.judul}</h2>
                    <div className="mt-3 h-1 w-16 bg-[#aeb9c4]" />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {kategori.foto.map((src, index) => (
                      <button
                        key={`${kategori.id}-${index}`}
                        onClick={() =>
                          setFotoTerpilih({
                            src,
                            judul: kategori.judul,
                            nomor: index + 1,
                          })
                        }
                        className="group overflow-hidden rounded-xl bg-[#c8d1d9] text-left"
                      >
                        <div className="aspect-[4/5] overflow-hidden">
                          <img
                            src={src}
                            alt={`${kategori.judul} ${index + 1}`}
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                            loading="lazy"
                          />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {fotoTerpilih && (
        <div
          onClick={() => setFotoTerpilih(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-5"
        >
          <button
            onClick={() => setFotoTerpilih(null)}
            className="absolute right-6 top-5 text-4xl text-white"
            aria-label="Tutup foto"
          >
            ×
          </button>

          <div onClick={(event) => event.stopPropagation()} className="max-h-[90vh] max-w-5xl">
            <img
              src={fotoTerpilih.src}
              alt={`${fotoTerpilih.judul} ${fotoTerpilih.nomor}`}
              className="max-h-[80vh] max-w-full rounded-lg object-contain"
            />

            <p className="mt-4 text-center text-white">
              {fotoTerpilih.judul} - Foto {fotoTerpilih.nomor}
            </p>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default Gallery;
