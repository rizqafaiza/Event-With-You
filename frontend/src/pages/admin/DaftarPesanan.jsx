import { useEffect, useState } from 'react';
import { panggilApiAdmin } from '../../utilities/adminApi';
import { formatRupiah, formatTanggal } from '../../utilities/format';
import PesanGalat from '../../components/admin/PesanGalat';

function BarisDetail({ label, children }) {
  return (
    <div>
      <dt className="text-xs text-ink/60">{label}</dt>
      <dd className="text-sm">{children}</dd>
    </div>
  );
}

export default function DaftarPesanan() {
  const [daftarPesanan, setDaftarPesanan] = useState([]);
  const [sedangMemuat, setSedangMemuat] = useState(true);
  const [galat, setGalat] = useState(null);
  const [galatAksi, setGalatAksi] = useState(null);
  const [pesanBerhasil, setPesanBerhasil] = useState('');
  const [idSedangDiproses, setIdSedangDiproses] = useState(null);
  const [idMenungguKonfirmasiTolak, setIdMenungguKonfirmasiTolak] = useState(null);

  useEffect(() => {
    let dibatalkan = false;

    async function muatPesanan() {
      try {
        const hasil = await panggilApiAdmin('/pesanan?status=pending');
        if (!dibatalkan) setDaftarPesanan(hasil.data);
      } catch (error) {
        if (!dibatalkan) setGalat(error);
      } finally {
        if (!dibatalkan) setSedangMemuat(false);
      }
    }

    muatPesanan();
    return () => {
      dibatalkan = true;
    };
  }, []);

  async function ubahStatus(pesanan, statusBaru) {
    setIdSedangDiproses(pesanan.book_id);
    setGalatAksi(null);
    setPesanBerhasil('');

    try {
      await panggilApiAdmin(`/pesanan/${pesanan.book_id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: statusBaru }),
      });

      setDaftarPesanan((daftarSebelumnya) =>
        daftarSebelumnya.filter((item) => item.book_id !== pesanan.book_id)
      );
      setIdMenungguKonfirmasiTolak(null);
      setPesanBerhasil(
        statusBaru === 'accepted'
          ? `Pesanan ${pesanan.nama_pemesan} diterima.`
          : `Pesanan ${pesanan.nama_pemesan} ditolak.`
      );
    } catch (error) {
      setGalatAksi(error);
    } finally {
      setIdSedangDiproses(null);
    }
  }

  if (galat) return <PesanGalat galat={galat} />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-normal">Pesanan Perlu Dikonfirmasi</h1>
        <p className="mt-1 text-sm text-ink/70">
          Diurutkan dari acara yang paling dekat. Pesanan yang sudah diputuskan tidak bisa diubah lagi.
        </p>
      </div>

      {pesanBerhasil && (
        <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
          {pesanBerhasil}
        </p>
      )}
      {galatAksi && <PesanGalat galat={galatAksi} />}

      {sedangMemuat ? (
        <p>Memuat pesanan...</p>
      ) : daftarPesanan.length === 0 ? (
        <p className="rounded-2xl border border-ink/10 bg-white p-8 text-center text-ink/70">
          Tidak ada pesanan yang menunggu konfirmasi.
        </p>
      ) : (
        <ul className="space-y-4">
          {daftarPesanan.map((pesanan) => {
            const sedangDiproses = idSedangDiproses === pesanan.book_id;
            const menungguKonfirmasiTolak = idMenungguKonfirmasiTolak === pesanan.book_id;

            return (
              <li key={pesanan.book_id} className="rounded-2xl border border-ink/10 bg-white p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h2 className="font-display text-xl font-normal">{pesanan.nama_pemesan}</h2>
                    <p className="text-xs text-ink/60">
                      Pesanan #{pesanan.book_id} &middot; dibuat {formatTanggal(pesanan.tanggal_book)}
                    </p>
                  </div>
                  <p className="font-display text-2xl">{formatRupiah(pesanan.total_harga)}</p>
                </div>

                <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <BarisDetail label="Acara">{pesanan.kategori} ({pesanan.jenis_paket})</BarisDetail>
                  <BarisDetail label="Tanggal acara">{formatTanggal(pesanan.tanggal_acara)}</BarisDetail>
                  <BarisDetail label="Jumlah tamu">{pesanan.jumlah_tamu} orang</BarisDetail>
                  <BarisDetail label="Kontak">{pesanan.kontak_pemesan}</BarisDetail>
                  <BarisDetail label="Email akun">{pesanan.email_akun}</BarisDetail>
                  <BarisDetail label="Layanan tambahan">
                    {pesanan.daftar_nama_tambahan.length > 0 ? pesanan.daftar_nama_tambahan.join(', ') : '-'}
                  </BarisDetail>
                  <BarisDetail label="Catatan">{pesanan.note || '-'}</BarisDetail>
                </dl>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {menungguKonfirmasiTolak ? (
                    <>
                      <span className="text-sm">Yakin menolak pesanan ini?</span>
                      <button
                        type="button"
                        disabled={sedangDiproses}
                        onClick={() => ubahStatus(pesanan, 'cancelled')}
                        className="cursor-pointer rounded-full bg-red-700 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {sedangDiproses ? 'Memproses...' : 'Ya, tolak'}
                      </button>
                      <button
                        type="button"
                        disabled={sedangDiproses}
                        onClick={() => setIdMenungguKonfirmasiTolak(null)}
                        className="cursor-pointer rounded-full border border-ink/30 px-5 py-2 text-sm transition-colors hover:bg-mist disabled:opacity-60"
                      >
                        Batal
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        disabled={sedangDiproses}
                        onClick={() => ubahStatus(pesanan, 'accepted')}
                        className="cursor-pointer rounded-full bg-emerald-700 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {sedangDiproses ? 'Memproses...' : 'Terima'}
                      </button>
                      <button
                        type="button"
                        disabled={sedangDiproses}
                        onClick={() => setIdMenungguKonfirmasiTolak(pesanan.book_id)}
                        className="cursor-pointer rounded-full border border-red-700 px-5 py-2 text-sm font-semibold text-red-700 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        Tolak
                      </button>
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}