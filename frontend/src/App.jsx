import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Layout from "./layout/Layout";
import AdminLayout from "./layout/AdminLayout";

import Dashboard from "./pages/Dashboard";
import CropAdvisor from "./pages/CropAdvisor";
import DiseaseDetection from "./pages/DiseaseDetection";
import Irrigation from "./pages/Irrigation";
import WeatherMarket from "./pages/WeatherMarket";
import Analytics from "./pages/Analytics";
import ChatAssistant from "./pages/ChatAssistant";
import AdminDashboard from "./pages/AdminDashboard";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>

        {/* PUBLIC ROUTES */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* MAIN APP (FARMER + ADMIN) */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="crop" element={<CropAdvisor />} />
          <Route path="disease" element={<DiseaseDetection />} />
          <Route path="irrigation" element={<Irrigation />} />
          <Route path="weather" element={<WeatherMarket />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="chat" element={<ChatAssistant />} />
        </Route>

        {/* ADMIN AREA (ADMIN ONLY) */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute roleRequired="ADMIN">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
        </Route>

      </Routes>
    </Router>
  );
}

export default App;