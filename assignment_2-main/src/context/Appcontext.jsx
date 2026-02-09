// src/context/AppContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [auth, setAuth] = useState(
    () => JSON.parse(localStorage.getItem("auth")) || null
  );
  const [assignments, setAssignments] = useState(
    () => JSON.parse(localStorage.getItem("assignments")) || []
  );
  const [submissions, setSubmissions] = useState(
    () => JSON.parse(localStorage.getItem("submissions")) || {}
  );

  // Load users.json
  useEffect(() => {
    fetch("/data/users.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch users.json");
        return res.json();
      })
      .then((data) => setUsers(data.users || []))
      .catch((err) => console.error("Failed to load users.json:", err));
  }, []);

  // Persist data to localStorage
  useEffect(() => {
    localStorage.setItem("auth", JSON.stringify(auth));
  }, [auth]);

  useEffect(() => {
    localStorage.setItem("assignments", JSON.stringify(assignments));
  }, [assignments]);

  useEffect(() => {
    localStorage.setItem("submissions", JSON.stringify(submissions));
  }, [submissions]);

  // 🔹 Login and Logout
  const login = (email, password) => {
    const user = users.find(
      (u) => u.email === email && u.password === password
    );
    if (user) {
      setAuth(user);
      return { ok: true, user };
    }
    return { ok: false, message: "Invalid credentials" };
  };

  const logout = () => {
    setAuth(null);
    localStorage.removeItem("auth");
  };

  // 🔹 Professor creates assignment
  const createAssignment = ({
    subject,
    title,
    description,
    driveLink,
    isGroup,
  }) => {
    if (!auth) return;
    const newAssignment = {
      id: "a_" + Date.now(),
      createdBy: String(auth.id),
      professorName: auth.name,
      subject,
      title,
      description,
      driveLink,
      isGroup,
      createdAt: new Date().toISOString(),
    };
    setAssignments((prev) => [newAssignment, ...prev]);
  };

  // 🔹 Student submits assignment
  const submitAssignment = (assignmentId, studentId, drivePostLink) => {
    const student = users.find((u) => String(u.id) === String(studentId));
    if (!student) {
      alert("Student not found!");
      return;
    }

    setSubmissions((prev) => {
      const next = { ...prev };
      if (!next[assignmentId]) next[assignmentId] = {};
      if (next[assignmentId][String(studentId)]?.submitted) {
        alert("You already submitted this assignment!");
        return prev;
      }

      next[assignmentId][String(studentId)] = {
        submitted: true,
        studentId: String(studentId),
        studentName: student.name,
        drivePostLink,
        timestamp: new Date().toISOString(),
      };
      return next;
    });
  };

  // 🔹 Optional delete submission
  const deleteSubmission = (assignmentId, studentId) => {
    setSubmissions((prev) => {
      const next = { ...prev };
      if (next[assignmentId] && next[assignmentId][String(studentId)]) {
        delete next[assignmentId][String(studentId)];
        if (Object.keys(next[assignmentId]).length === 0) {
          delete next[assignmentId];
        }
      }
      return next;
    });
  };

  // 🔹 Helper
  const getStudentAssignments = (subject = null) => {
    if (!assignments.length) return [];
    if (!subject) return assignments;
    return assignments.filter((a) => a.subject === subject);
  };

  const value = {
    users,
    setUsers,
    auth,
    login,
    logout,
    assignments,
    createAssignment,
    submissions,
    submitAssignment,
    deleteSubmission,
    getStudentAssignments,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// ✅ Export hook
export const useApp = () => useContext(AppContext);
