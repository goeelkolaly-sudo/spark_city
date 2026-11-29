import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Reports from "./pages/Reports";
import SmartTraffic from "./pages/SmartTraffic";
import Emergency from "./pages/Emergency";
import WasteManagement from "./pages/WasteManagement";
import AirQuality from "./pages/AirQuality";
import Parking from "./pages/Parking";
import SmartIrrigation from "./pages/SmartIrrigation";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/traffic" element={<SmartTraffic />} />
        <Route path="/emergency" element={<Emergency />} />
        <Route path="/waste" element={<WasteManagement />} />
        <Route path="/air-quality" element={<AirQuality />} />
        <Route path="/parking" element={<Parking />} />
        <Route path="/irrigation" element={<SmartIrrigation />} />
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </BrowserRouter>
  );
}