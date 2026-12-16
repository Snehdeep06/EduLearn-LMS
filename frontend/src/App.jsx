import { useEffect, useRef, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  useLocation,
  Navigate
} from "react-router-dom";

import {
  GraduationCap,
  LayoutDashboard,
  BookOpen,
  ClipboardList,
  Award,
  Settings as SettingsIcon,
  Bell,
  CalendarDays,
  LogIn,
  Menu as MenuIcon,
  X
} from "lucide-react";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import Assignments from "./pages/Assignments";
import Certificates from "./pages/Certificates";
import StudySchedule from "./pages/StudySchedule";
import Settings from "./pages/Settings";

import "./App.css";

const menu = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "My Courses", path: "/courses", icon: BookOpen },
  { name: "Assignments", path: "/assignments", icon: ClipboardList },
  { name: "Certificates", path: "/certificates", icon: Award },
  { name: "Study Schedule", path: "/schedule", icon: CalendarDays },
  { name: "Settings", path: "/settings", icon: SettingsIcon }
];

function Sidebar({ open, onNavigate, firstNavLinkRef, onDialogKeyDown }) {
  return (
    <>
      {open && <button className="sidebar-backdrop" type="button" aria-label="Close navigation" onClick={onNavigate} />}
      <aside
        className={`sidebar${open ? " sidebar-open" : ""}`}
        id="primary-navigation"
        role={open ? "dialog" : undefined}
        aria-modal={open ? "true" : undefined}
        aria-label="Primary navigation"
        onKeyDown={open ? onDialogKeyDown : undefined}
      >
        <NavLink to="/" className="logo" onClick={onNavigate} aria-label="EduLearn home">
          <GraduationCap aria-hidden="true" />
          <span>EduLearn</span>
        </NavLink>

        <p className="menu-title">YOUR LEARNING</p>
        <nav aria-label="Main navigation" className="sidebar-links">
          {menu.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={onNavigate}
                ref={item.path === "/" ? firstNavLinkRef : undefined}
                className={({ isActive }) => isActive ? "menu active" : "menu"}
              >
                <Icon aria-hidden="true" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <span className="sidebar-note-icon"><BookOpen aria-hidden="true" /></span>
            <div><strong>Keep your momentum</strong><span>A little progress each day adds up.</span></div>
          </div>
          <NavLink to="/login" className="menu logout-link" onClick={onNavigate}>
            <LogIn aria-hidden="true" />
            <span>Sign-in preview</span>
          </NavLink>
        </div>
      </aside>
    </>
  );
}

function Navbar({ onMenuToggle, menuOpen, menuButtonRef }) {
  const location = useLocation();
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const notificationButtonRef = useRef(null);
  const closeNotifications = () => {
    setNotificationsOpen(false);
    window.requestAnimationFrame(() => notificationButtonRef.current?.focus());
  };

  useEffect(() => {
    if (!notificationsOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setNotificationsOpen(false);
        window.requestAnimationFrame(() => notificationButtonRef.current?.focus());
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [notificationsOpen]);

  const titles = {
    "/": "Dashboard",
    "/courses": "My Courses",
    "/assignments": "Assignments",
    "/certificates": "Certificates",
    "/schedule": "Study Schedule",
    "/settings": "Settings"
  };
  const title = titles[location.pathname] || "EduLearn";

  return (
    <header className="navbar">
      <button
        className="mobile-menu-toggle icon-button"
        ref={menuButtonRef}
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={onMenuToggle}
      >
        {menuOpen ? <X aria-hidden="true" /> : <MenuIcon aria-hidden="true" />}
      </button>
      <div className="navbar-title">
        <p className="eyebrow">STUDENT WORKSPACE</p>
        <h1>{title}</h1>
      </div>

      <div className="nav-actions">
        <div className="notification-wrap">
          <button
            className="icon-button notification-button"
            ref={notificationButtonRef}
            type="button"
            aria-label="Notifications"
            aria-expanded={notificationsOpen}
            aria-haspopup="dialog"
            aria-controls="notification-panel"
            onClick={() => setNotificationsOpen((open) => !open)}
          >
            <Bell aria-hidden="true" />
          </button>
          {notificationsOpen && (
            <section className="notification-panel" id="notification-panel" role="dialog" aria-labelledby="notification-heading">
              <div className="notification-heading-row">
                <h2 id="notification-heading">Notifications</h2>
                <button className="notification-close" type="button" aria-label="Close notifications" onClick={closeNotifications}>
                  <X aria-hidden="true" />
                </button>
              </div>
              <p>Notifications aren&apos;t available in this preview yet.</p>
            </section>
          )}
        </div>
        <NavLink to="/settings" className="profile-link" aria-label="Open account settings">
          <span className="avatar" aria-hidden="true">ST</span>
          <span className="profile-name">Student</span>
        </NavLink>
      </div>
    </header>
  );
}

function MainLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const firstNavLinkRef = useRef(null);

  useEffect(() => {
    const handlePopState = () => {
      if (menuButtonRef.current?.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        window.requestAnimationFrame(() => menuButtonRef.current?.focus());
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (menuOpen) firstNavLinkRef.current?.focus();
  }, [menuOpen]);

  const closeNavigation = () => {
    setMenuOpen(false);
    if (menuOpen) window.requestAnimationFrame(() => menuButtonRef.current?.focus());
  };

  const handleNavigationKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeNavigation();
      return;
    }
    if (event.key !== "Tab") return;

    const links = event.currentTarget.querySelectorAll("a[href]");
    if (links.length === 0) return;
    const firstLink = links[0];
    const lastLink = links[links.length - 1];
    if (event.shiftKey && document.activeElement === firstLink) {
      event.preventDefault();
      lastLink.focus();
    } else if (!event.shiftKey && document.activeElement === lastLink) {
      event.preventDefault();
      firstLink.focus();
    }
  };

  return (
    <div className="app">
      <Sidebar
        open={menuOpen}
        onNavigate={closeNavigation}
        firstNavLinkRef={firstNavLinkRef}
        onDialogKeyDown={handleNavigationKeyDown}
      />
      <div className="main-column">
        <Navbar
          onMenuToggle={() => setMenuOpen((open) => !open)}
          menuOpen={menuOpen}
          menuButtonRef={menuButtonRef}
        />
        <main className="main" id="main-content" tabIndex="-1">
          <p className="preview-disclosure">Preview mode · sample content · changes reset on reload</p>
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
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/*" element={<MainLayout />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
