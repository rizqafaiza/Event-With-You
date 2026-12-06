const URL_SERVER = import.meta.env.VITE_SERVER_URL || 'http://localhost:5000';

export async function panggilApiAdmin(jalur, opsi = {}) {
  const token = localStorage.getItem('token');

  const respons = await fetch(`${URL_SERVER}/api/admin${jalur}`, {
    ...opsi,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await respons.json().catch(() => ({}));

  if (!respons.ok) {
    const galat = new Error(data.message || 'Terjadi kesalahan, coba lagi');
    galat.status = respons.status;
    throw galat;
  }

  return data;
}