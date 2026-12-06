import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Tombol from '../components/Tombol';
import LayananItem from '../components/LayananItem';

const layanan = [
  {
    id: 'wedding',
    judul: 'Pernikahan',
    gambar: '/assets/images/services/wedding.jpg',
    alt: 'Dokumentasi Wedding',
    deskripsi:
      'Sempurnakan momen istimewa Anda bersama kami. Layanan wedding organizer profesional yang mengurus perencanaan, konsep visual, hingga eksekusi acara presisi dan penuh kehangatan.',
  },
  {
    id: 'birthday',
    judul: 'Ulang Tahun',
    gambar: '/assets/images/services/birthday.jpg',
    alt: 'Dokumentasi Birthday',
    deskripsi:
      'Setiap ulang tahun adalah momen berharga. Kami mengelola tema pesta, hiburan, hingga katering untuk memastikan Anda dan para tamu dapat menikmati perayaan tanpa khawatir.',
  },
  {
    id: 'seminar',
    judul: 'Seminar',
    gambar: '/assets/images/services/seminar.jpg',
    alt: 'Dokumentasi Seminar',
    deskripsi:
      'Ciptakan pengalaman edukatif dan interaktif bagi peserta Anda. Kami mengurus seluruh kebutuhan teknis dan logistik seminar, baik secara tatap muka (offline) maupun hybrid.',
  },
  {
    id: 'corporate',
    judul: 'Perusahaan',
    gambar: '/assets/images/services/corporate.jpg',
    alt: 'Dokumentasi Corporate Event',
    deskripsi:
      'Hubungkan tim dan mitra bisnis Anda dalam acara yang berkesan. Kami membantu mendesain corporate gathering dan acara apresiasi perusahaan yang inspiratif, terstruktur, dan lancar.',
  },
];

export default function Beranda() {
  const { hash, key } = useLocation();

  // Gulir ke bagian sesuai hash (mis. #layanan); tanpa hash, kembali ke atas
  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [hash, key]);

  return (
    <div className="min-h-screen bg-cream font-times text-ink">
      <Navbar />

      <main>
        <section
          id="beranda"
          className="relative flex min-h-[70vh] scroll-mt-16 items-center bg-ink bg-cover bg-center"
          style={{ backgroundImage: 'url(/assets/images/Header.jpeg)' }}
        >
          <div className="absolute inset-0 bg-ink/50"></div>
          <div className="relative mx-auto w-full max-w-6xl px-5 text-left text-cream">
            <h1 className="max-w-xl font-display text-4xl font-normal leading-tight md:text-6xl">
              Istimewakan Momenmu Bersama Kami
            </h1>
            <p className="mt-4 text-lg">Pernikahan, Ulang Tahun, Seminar, Perusahaan</p>
            <Tombol ke="/portofolio" className="mt-8">Lihat Portofolio</Tombol>
          </div>
        </section>

        <section id="layanan" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20">
          <h2 className="mx-auto max-w-xl border-t border-ink pt-10 text-center font-display text-3xl font-normal leading-snug md:text-4xl lg:text-[2.5rem]">
            Solusi Acara Komprehensif Sesuai Kebutuhan Anda
          </h2>

          <div className="mt-16 space-y-20">
            {layanan.map((item, indeks) => (
              <LayananItem key={item.id} {...item} kebalik={indeks % 2 === 1} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
