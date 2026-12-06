const formatterRupiah = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
});

export function formatRupiah(angka) {
  return formatterRupiah.format(angka);
}

export function formatTanggal(teksTanggal) {
  if (!teksTanggal) return '-';

  let tanggal;

  if (/^\d{4}-\d{2}-\d{2}$/.test(teksTanggal)) {
    const [tahun, bulan, hari] = teksTanggal.split('-').map(Number);
    tanggal = new Date(tahun, bulan - 1, hari);
  } else {
    tanggal = new Date(teksTanggal);
  }

  return tanggal.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}