import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import { ambilPengguna, keluarDariSesi } from '../../utilities/sesi';

const menuAdmin = [
  { ke: '/admin', teks: 'Dashboard', persisHalamanIni: true },
  { ke: '/admin/pesanan', teks: 'Perlu Dikonfirmasi', persisHalamanIni: false },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const pengguna = ambilPengguna();

  function keluar() {
    keluarDariSesi();
    navigate('/login');
  }

  const kelasMenu = ({ isActive }) =>
    `rounded-lg px-4 py-2 text-sm transition-colors ${
      isActive ? 'bg-ink font-semibold text-cream' : 'hover:bg-mist'
    }`;

  return (
    <div className="min-h-screen bg-cream font-times text-ink md:flex">
      <aside className="border-b border-ink/10 bg-mist/40 p-4 md:flex md:min-h-screen md:w-64 md:shrink-0 md:flex-col md:border-b-0 md:border-r">
        <div className="flex items-center justify-between md:block">
          <Link to="/admin" className="font-display text-xl">Event With You</Link>
          <p className="text-xs uppercase tracking-wide text-ink/60 md:mt-1">Panel Admin</p>
        </div>

        <nav className="mt-4 flex gap-2 md:flex-col" aria-label="Menu admin">
          {menuAdmin.map((menu) => (
            <NavLink key={menu.ke} to={menu.ke} end={menu.persisHalamanIni} className={kelasMenu}>
              {menu.teks}
            </NavLink>
          ))}
        </nav>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-ink/10 pt-4 text-sm md:mt-auto md:flex-col md:items-start">
          <p className="truncate">{pengguna?.nama || pengguna?.email}</p>
          <div className="flex gap-4">
            <Link to="/" className="underline-offset-4 hover:underline">Lihat situs</Link>
            <button type="button" onClick={keluar} className="cursor-pointer underline-offset-4 hover:underline">
              Keluar
            </button>
          </div>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-5 md:p-8">
        <Outlet />
      </main>
    </div>
  );
}