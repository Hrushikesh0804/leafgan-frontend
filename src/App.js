import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// 🏠 Home page
import Home from "./pages/Home";
import "./App.css";

// 🌿 LFLSeg pipeline
import LFLSEGApp from "./LFLSEGApp";

// 🍃 LeafGAN training
import LeafGANTrainer from "./LeafGANTrainer";

// 🧪 Synthetic dataset generation
import SyntheticGenerator from "./SyntheticGenerator";

// 🔐 Auth pages
import Login from "./pages/Login";
import Register from "./pages/Register";

// 🔒 Route guard
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 🔐 Default entry → Login */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* 🔑 Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 🏠 Protected Home */}
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        {/* 🌿 LFLSeg pipeline */}
        <Route
          path="/lflseg"
          element={
            <ProtectedRoute>
              <LFLSEGApp />
            </ProtectedRoute>
          }
        />

        {/* 🍃 LeafGAN training */}
        <Route
          path="/leafgan-train"
          element={
            <ProtectedRoute>
              <LeafGANTrainer />
            </ProtectedRoute>
          }
        />

        {/* 🧪 Synthetic dataset generation */}
        <Route
          path="/synthetic"
          element={
            <ProtectedRoute>
              <SyntheticGenerator />
            </ProtectedRoute>
          }
        />

        {/* ❓ Fallback */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}
