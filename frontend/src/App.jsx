import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  useLocation,
  useNavigate,
  Navigate,
} from "react-router-dom";

import {
  GraduationCap,
  LayoutDashboard,
  BookOpen,
  ClipboardList,
  Award,
  CalendarDays,
  Settings as SettingsIcon,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { supabase } from "./lib/supabase";

import { useAuth } from "./context/AuthContext";
import { RequireAuth, RedirectIfAuthed } from "./components/RouteGuards";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import Assignments from "./pages/Assignments";
import Certificates from "./pages/Certificates";
import StudySchedule from "./pages/StudySchedule";
import Settings from "./pages/Settings";

import "./App.css";

function Sidebar({ open, onClose }) {
  const { profile } = useAuth();
  const navigate = useNavigate();

  const menu = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "My Courses", path: "/courses", icon: BookOpen },
    { name: "Assignments", path: "/assignments", icon: ClipboardList },
    { name: "Certificates", path: "/certificates", icon: Award },
    { name: "Study Schedule", path: "/schedule", icon: CalendarDays },
    { name: "Settings", path: "/settings", icon: SettingsIcon },
  ];

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login", { replace: true });
  };

  return (
    <>
      {open && <div className="sidebar-overlay" onClick={onClose} />}
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="sidebar-head">
          <h2 className="logo">
            <GraduationCap size={28} /> EduLearn
          </h2>
          <button className="sidebar-close" onClick={onClose} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        <p className="menu-title">MAIN MENU</p>

        <nav className="menu-list">
          {menu.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={onClose}
                className={({ isActive }) => (isActive ? "menu active" : "menu")}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-foot">
          <div className="sidebar-user">
            <div className="avatar">
              {initials(profile?.full_name || "Student")}
            </div>
            <div className="sidebar-user-info">
              <b>{profile?.full_name || "Student"}</b>
              <small>Student</small>
            </div>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

function initials(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function Navbar({ onMenu }) {
  const location = useLocation();
  const { profile } = useAuth();

  const titles = {
    "/": "Dashboard",
    "/courses": "My Courses",
    "/assignments": "Assignments",
    "/certificates": "Certificates",
    "/schedule": "Study Schedule",
    "/settings": "Settings",
  };

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button className="menu-toggle" onClick={onMenu} aria-label="Open menu">
          <Menu size={22} />
        </button>
        <div>
          <h3>{titles[location.pathname] || "EduLearn"}</h3>
          <p>Welcome back to your learning platform!</p>
        </div>
      </div>

      <div className="nav-actions">
        <div className="avatar avatar-sm">
          {initials(profile?.full_name || "Student")}
        </div>
        <b className="nav-name">{profile?.full_name || "Student"}</b>
      </div>
    </header>
  );
}

function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="main">
        <Navbar onMenu={() => setSidebarOpen(true)} />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/assignments" element={<Assignments />} />
          <Route path="/certificates" element={<Certificates />} />
          <Route path="/schedule" element={<StudySchedule />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={
            <RedirectIfAuthed>
              <Login />
            </RedirectIfAuthed>
          }
        />
        <Route
          path="/register"
          element={
            <RedirectIfAuthed>
              <Register />
            </RedirectIfAuthed>
          }
        />
        <Route
          path="/*"
          element={
            <RequireAuth>
              <MainLayout />
            </RequireAuth>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
