import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { panggilApiAdmin } from '../../utilities/adminApi';
import { formatRupiah, formatTanggal } from '../../utilities/format';
import LencanaStatus from '../../components/admin/LencanaStatus';
import PesanGalat from '../../components/admin/PesanGalat';

function KartuRingkasan({ judul, nilai, keterangan, menonjol = false }) {
  return (
    <div
      className={`rounded-2xl border p-5 ${
        menonjol ? 'border-amber-300 bg-amber-50' : 'border-ink/10 bg-white'
      }`}
    >
      <p className="text-sm text-ink/70">{judul}</p>
      <p className="mt-2 font-display text-3xl">{nilai}</p>
      {keterangan && <p className="mt-1 text-xs text-ink/60">{keterangan}</p>}
    </div>
  );
}

export default function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [galat, setGalat] = useState(null);

  useEffect(() => {
    let dibatalkan = false;

    async function muatDashboard() {
      try {
        const data = await panggilApiAdmin('/dashboard');
        if (!dibatalkan) setDashboard(data);
      } catch (error) {
        if (!dibatalkan) setGalat(error);
      }
    }

    muatDashboard();
    return () => {
      dibatalkan = true;
    };
  }, []);

  if (galat) return <PesanGalat galat={galat} />;
  if (!dashboard) return <p>Memuat dashboard...</p>;

  const { ringkasan, pesanan_per_kategori, pesanan_terbaru } = dashboard;
  const jumlahTerbanyak = Math.max(...pesanan_per_kategori.map((item) => item.jumlah_pesanan), 1);

  return (
    <div className="space-y-8">
      <h1 className="font-display text-3xl font-normal">Dashboard</h1>

      <section aria-label="Ringkasan" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KartuRingkasan
          judul="Total Pesanan"
          nilai={ringkasan.total_pesanan}
          keterangan={`${ringkasan.jumlah_dibatalkan} ditolak`}
        />
        <KartuRingkasan
          judul="Perlu Dikonfirmasi"
          nilai={ringkasan.jumlah_menunggu}
          keterangan="Menunggu keputusan admin"
          menonjol={ringkasan.jumlah_menunggu > 0}
        />
        <KartuRingkasan judul="Pesanan Diterima" nilai={ringkasan.jumlah_diterima} />
        <KartuRingkasan
          judul="Total Pendapatan"
          nilai={formatRupiah(ringkasan.total_pendapatan)}
          keterangan="Dari pesanan yang diterima"
        />
      </section>

      <div className="grid gap-8 xl:grid-cols-3">
        <section className="rounded-2xl border border-ink/10 bg-white p-5 xl:col-span-1">
          <h2 className="font-display text-xl font-normal">Pesanan per Kategori</h2>
          <p className="text-xs text-ink/60">Tidak termasuk pesanan yang ditolak</p>
          <ul className="mt-4 space-y-4">
            {pesanan_per_kategori.map((item) => (
              <li key={item.kategori}>
                <div className="flex justify-between text-sm">
                  <span>{item.kategori}</span>
                  <span className="font-semibold">{item.jumlah_pesanan}</span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-mist/50">
                  <div
                    className="h-2 rounded-full bg-mist-dark"
                    style={{ width: `${(item.jumlah_pesanan / jumlahTerbanyak) * 100}%` }}
                  ></div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-ink/10 bg-white p-5 xl:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-normal">Pesanan Terbaru</h2>
            <Link to="/admin/pesanan" className="text-sm underline-offset-4 hover:underline">
              Lihat yang perlu dikonfirmasi &gt;
            </Link>
          </div>

          {pesanan_terbaru.length === 0 ? (
            <p className="mt-4 text-sm text-ink/70">Belum ada pesanan masuk.</p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[32rem] text-left text-sm">
                <thead className="border-b border-ink/10 text-ink/70">
                  <tr>
                    <th className="py-2 pr-4 font-normal">Pemesan</th>
                    <th className="py-2 pr-4 font-normal">Acara</th>
                    <th className="py-2 pr-4 font-normal">Tanggal Acara</th>
                    <th className="py-2 pr-4 font-normal">Total</th>
                    <th className="py-2 font-normal">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {pesanan_terbaru.map((pesanan) => (
                    <tr key={pesanan.book_id} className="border-b border-ink/5 last:border-0">
                      <td className="py-3 pr-4">{pesanan.nama_pemesan}</td>
                      <td className="py-3 pr-4">{pesanan.kategori} ({pesanan.jenis_paket})</td>
                      <td className="py-3 pr-4">{formatTanggal(pesanan.tanggal_acara)}</td>
                      <td className="py-3 pr-4">{formatRupiah(pesanan.total_harga)}</td>
                      <td className="py-3"><LencanaStatus status={pesanan.status_book} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}