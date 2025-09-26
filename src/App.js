import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ActivatePage from "./pages/ActivatePage/ActivatePage";
import HomePage from "./pages/HomePage/HomePage";
import PrivateRoute from "./PrivateRoute";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/register" />} /> {/* Default redirect */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/activate/:token" element={<ActivatePage />} /> {/* route kích hoạt */}
        <Route path="/home" element={
          <PrivateRoute>
            <HomePage />
          </PrivateRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
