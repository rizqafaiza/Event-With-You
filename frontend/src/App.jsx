import { BrowserRouter, Routes, Route } from "react-router-dom";
import Pemesanan from "./pages/Pemesanan";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/pemesanan" element={<Pemesanan />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
