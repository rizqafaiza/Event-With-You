import { BrowserRouter, Routes, Route } from "react-router-dom";
import Pemesanan from "./pages/Pemesanan";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/pemesanan" element={<Pemesanan />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
