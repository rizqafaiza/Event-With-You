import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [menuTerbuka, setMenuTerbuka] = useState(false);
  const [bagianAktif, setBagianAktif] = useState('beranda');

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

  const kelasLink = 'underline-offset-4 hover:underline';
  const kelasLinkAktif = 'underline underline-offset-4';
  const tutupMenu = () => setMenuTerbuka(false);

  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-cream/95 backdrop-blur">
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
          className={`absolute left-0 top-full ${menuTerbuka ? 'flex' : 'hidden'} w-full flex-col gap-3 bg-cream px-5 py-4 md:static md:flex md:w-auto md:flex-row md:gap-8 md:p-0`}
        >
          <li>
            <a
              href="/#beranda"
              onClick={tutupMenu}
              aria-current={bagianAktif === 'beranda' ? 'page' : undefined}
              className={bagianAktif === 'beranda' ? kelasLinkAktif : kelasLink}
            >
              Beranda
            </a>
          </li>
          <li>
            <a
              href="/#layanan"
              onClick={tutupMenu}
              aria-current={bagianAktif === 'layanan' ? 'page' : undefined}
              className={bagianAktif === 'layanan' ? kelasLinkAktif : kelasLink}
            >
              Layanan
            </a>
          </li>
          <li>
            <Link to="/portofolio" onClick={tutupMenu} className={kelasLink}>Galeri</Link>
          </li>
          <li>
            <Link to="/pemesanan" onClick={tutupMenu} className={kelasLink}>Pemesanan</Link>
          </li>
          <li>
            <Link to="/login" onClick={tutupMenu} className={kelasLink}>Masuk</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}