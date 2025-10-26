import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import DashboardLayout from "./layouts/DashboardLayout";
import Mesas from "./pages/Mesas";
import POSLayout from "./features/pos/POSLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta pública */}
        <Route path="/" element={<Login />} />

        {/* Rutas protegidas dentro del Dashboard */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route path="mesas" element={<Mesas />} />
          <Route path="pos" element={<POSLayout />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
