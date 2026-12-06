const tampilanStatus = {
  pending: { teks: 'Menunggu', kelas: 'bg-amber-100 text-amber-800' },
  accepted: { teks: 'Diterima', kelas: 'bg-emerald-100 text-emerald-800' },
  cancelled: { teks: 'Ditolak', kelas: 'bg-red-100 text-red-800' },
};

export default function LencanaStatus({ status }) {
  const tampilan = tampilanStatus[status] || { teks: status, kelas: 'bg-mist text-ink' };

  return (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${tampilan.kelas}`}>
      {tampilan.teks}
    </span>
  );
}