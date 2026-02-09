// src/App.jsx
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AppProvider, useApp } from "./context/AppContext";
import Login from "./components/Login";
import Signup from "./components/Signup"; // ✅ added
import ProfessorDashboard from "./components/ProfessorDashboard";
import StudentDashboard from "./components/StudentDashboard";

export default function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />{" "}
          {/* ✅ new signup route */}
          <Route
            path="/professor"
            element={
              <RequireAuth role="professor">
                <ProfessorDashboard />
              </RequireAuth>
            }
          />
          <Route
            path="/student"
            element={
              <RequireAuth role="student">
                <StudentDashboard />
              </RequireAuth>
            }
          />
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

// ✅ Protects routes based on login + role
function RequireAuth({ children, role }) {
  const { auth } = useApp();

  if (!auth) return <Navigate to="/login" replace />;

  if (role && auth.role !== role) {
    // Redirect to correct dashboard if role mismatch
    return (
      <Navigate
        to={auth.role === "professor" ? "/professor" : "/student"}
        replace
      />
    );
  }

  return children;
}
