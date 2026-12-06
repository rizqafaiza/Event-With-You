import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [menuTerbuka, setMenuTerbuka] = useState(false);
  const [bagianAktif, setBagianAktif] = useState('beranda');
  const { pathname } = useLocation();

  // Khusus halaman Beranda: pindah ke "layanan" setelah section layanan mendekati atas layar
  useEffect(() => {
    const bagianLayanan = document.getElementById('layanan');
    if (!bagianLayanan) return;

    function perbaruiBagianAktif() {
      setBagianAktif(bagianLayanan.getBoundingClientRect().top <= 120 ? 'layanan' : 'beranda');
    }

    window.addEventListener('scroll', perbaruiBagianAktif, { passive: true });
    perbaruiBagianAktif();
    return () => window.removeEventListener('scroll', perbaruiBagianAktif);
  }, []);

  // Menu yang ditandai aktif tergantung halaman yang sedang dibuka
  let menuAktif = '';
  if (pathname === '/') menuAktif = bagianAktif;
  else if (pathname === '/portofolio') menuAktif = 'galeri';
  else if (pathname === '/pemesanan') menuAktif = 'pemesanan';

  const kelasLink = 'underline-offset-4 hover:underline';
  const kelasLinkAktif = 'underline underline-offset-4';
  const kelasMenu = (namaMenu) => (menuAktif === namaMenu ? kelasLinkAktif : kelasLink);
  const penandaAktif = (namaMenu) => (menuAktif === namaMenu ? 'page' : undefined);
  const tutupMenu = () => setMenuTerbuka(false);

  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-cream/95 font-times text-ink backdrop-blur">
      <nav
        className="relative mx-auto flex max-w-6xl items-center justify-between px-5 py-3"
        aria-label="Navigasi utama"
      >
        <Link to="/" className="font-display text-xl">
          Event With You
        </Link>

        <button
          type="button"
          className="cursor-pointer text-xl md:hidden"
          aria-label={menuTerbuka ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={menuTerbuka}
          onClick={() => setMenuTerbuka(!menuTerbuka)}
        >
          &#9776;
        </button>

        <ul
          className={`absolute left-0 top-full ${menuTerbuka ? 'flex' : 'hidden'} w-full flex-col gap-3 bg-cream px-5 py-4 md:static md:flex md:w-auto md:flex-row md:items-center md:gap-8 md:bg-transparent md:p-0`}
        >
          <li>
            <a
              href="/#beranda"
              onClick={tutupMenu}
              aria-current={penandaAktif('beranda')}
              className={kelasMenu('beranda')}
            >
              Beranda
            </a>
          </li>
          <li>
            <a
              href="/#layanan"
              onClick={tutupMenu}
              aria-current={penandaAktif('layanan')}
              className={kelasMenu('layanan')}
            >
              Layanan
            </a>
          </li>
          <li>
            <Link
              to="/portofolio"
              onClick={tutupMenu}
              aria-current={penandaAktif('galeri')}
              className={kelasMenu('galeri')}
            >
              Galeri
            </Link>
          </li>
          <li>
            <Link
              to="/pemesanan"
              onClick={tutupMenu}
              aria-current={penandaAktif('pemesanan')}
              className={kelasMenu('pemesanan')}
            >
              Pemesanan
            </Link>
          </li>
          <li>
            <Link
              to="/login"
              onClick={tutupMenu}
              className="inline-block rounded-full bg-ink px-6 py-2 text-cream transition-colors hover:bg-[#8999a8]"
            >
              Masuk
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}