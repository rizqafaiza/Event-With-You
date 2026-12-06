export function ambilPengguna() {
  try {
    return JSON.parse(localStorage.getItem('user')) || null;
  } catch {
    return null;
  }
}

export function keluarDariSesi() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}