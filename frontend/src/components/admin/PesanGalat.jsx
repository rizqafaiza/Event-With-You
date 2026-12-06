import { Link } from 'react-router-dom';

export default function PesanGalat({ galat }) {
  const sesiBermasalah = galat.status === 401 || galat.status === 403;

  return (
    <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
      <p>{galat.message}</p>
      {sesiBermasalah && (
        <p className="mt-2">
          <Link to="/login" className="font-semibold underline">Masuk kembali sebagai admin</Link>
        </p>
      )}
    </div>
  );
}