import { BrowserRouter, Routes, Route } from "react-router-dom";
import Beranda from "./pages/Beranda";
import Pemesanan from "./pages/Pemesanan";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Gallery from "./pages/Gallery";
<<<<<<< HEAD
import AdminRoute from "./components/AdminRoute";
import AdminLayout from "./components/admin/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import DaftarPesanan from "./pages/admin/DaftarPesanan";
=======
import Riwayat from "./pages/Riwayat";
>>>>>>> 1d36cbadaebab181682e9ca1f659161c34bb18ba

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Beranda />} />
        <Route path="/portofolio" element={<Gallery />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/pemesanan" element={<Pemesanan />} />
<<<<<<< HEAD
        <Route path="/admin" element={<AdminRoute />}>
          <Route element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="pesanan" element={<DaftarPesanan />} />
          </Route>
        </Route>
=======
        <Route path="/riwayat" element={<Riwayat />} />
>>>>>>> 1d36cbadaebab181682e9ca1f659161c34bb18ba
      </Routes>
    </BrowserRouter>
  );
}

export default App;