import { Link } from 'react-router-dom';

export default function Footer() {
  const kelasLink = 'underline-offset-4 hover:underline';

  return (
    <footer className="border-t border-ink/10 bg-mist/40">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm md:flex-row">
        <p className="font-display text-lg">Event With You</p>
        <ul className="flex flex-wrap justify-center gap-6">
          <li><a href="/#beranda" className={kelasLink}>Beranda</a></li>
          <li><a href="/#layanan" className={kelasLink}>Layanan</a></li>
          <li><a href="/portofolio.html" className={kelasLink}>Galeri</a></li>
          <li><Link to="/pemesanan" className={kelasLink}>Kalkulator</Link></li>
          <li><Link to="/pemesanan" className={kelasLink}>Pesan</Link></li>
        </ul>
        <p>&copy; 2026 Event With You</p>
      </div>
    </footer>
  );
}