import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Navbar
import Navbar from "./components/Navbar/Navbar";

// Auth Pages
import Login from "./components/Auth/Login/Login";
import Register from "./components/Auth/Register/Register";

// Protected Page
import Home from "./pages/Home/Home";

// Common Components
import ProtectedRoute from "./components/Common/ProtectedRoute";
import UploadSoil from "./pages/UploadSoil/UploadSoil";
import ViewSoil from "./pages/ViewSoil/ViewSoil";

import UserProfile from "./pages/UserProfile/UserProfile";

// CSS

const App = () => {
  // Import BookAppointment component

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Route */}
        <Route path="/" element={<Home />} />
        <Route
          path="/upload-soil"
          element={
            <ProtectedRoute>
              <UploadSoil />
            </ProtectedRoute>
          }
        />
        <Route
          path="/view-soil"
          element={
            <ProtectedRoute>
              <ViewSoil />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <UserProfile />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
