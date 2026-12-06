import { Navigate, Outlet } from 'react-router-dom';
import { ambilPengguna } from '../utilities/sesi';

export default function AdminRoute() {
  const token = localStorage.getItem('token');
  const pengguna = ambilPengguna();

  if (!token || !pengguna) {
    return <Navigate to="/login" replace />;
  }

  if (pengguna.role_user !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}