import { useEffect, useState } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";

import {
  FaHospital,
  FaChartPie,
  FaUsers,
  FaUserMd,
  FaUserNurse,
  FaCalendarCheck,
  FaFileInvoiceDollar,
  FaCapsules,
  FaFileMedical,
  FaBell,
  FaClipboardList,
  FaChartBar,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaHeartbeat,
  FaCircle,
  FaBed,
  FaBoxes,
  FaPrescription,
  FaConciergeBell,
} from "react-icons/fa";

import authService from "../../services/authService";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [adminName, setAdminName] = useState("Admin");

  const isLoggedIn = !!localStorage.getItem("medcore_token");

  // Load logged-in user name safely
  useEffect(() => {
    let isMounted = true;

    const loadUser = async () => {
      try {
        const user = await authService.getCurrentUser();

        if (isMounted) {
          const email = user?.email || "";

          const name =
            email.toLowerCase() === "admin@medcore.com"
              ? "Admin"
              : user?.firstName || user?.name || email.split("@")[0] || "User";

          setAdminName(name);
        }
      } catch (error) {
        if (isMounted) {
          setAdminName("User");
        }
      }
    };

    if (isLoggedIn) {
      loadUser();
    }

    return () => {
      isMounted = false;
    };
  }, [isLoggedIn]);

  // Sidebar body classes
  useEffect(() => {
    const shouldShowSidebar =
      isLoggedIn && location.pathname !== "/" && location.pathname !== "/login";

    document.body.classList.toggle("medcore-sidebar-active", shouldShowSidebar);

    document.body.classList.toggle(
      "medcore-sidebar-collapsed",
      shouldShowSidebar && collapsed,
    );

    return () => {
      document.body.classList.remove("medcore-sidebar-active");
      document.body.classList.remove("medcore-sidebar-collapsed");
    };
  }, [isLoggedIn, location.pathname, collapsed]);

  // Close mobile menu after navigation
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  if (
    !isLoggedIn ||
    location.pathname === "/" ||
    location.pathname === "/login"
  ) {
    return null;
  }

  const handleLogout = () => {
    setMenuOpen(false);
    authService.logout();
    navigate("/login", { replace: true });
  };

  const navItems = [
    {
      path: "/analytics",
      label: "Dashboard",
      emoji: "📊",
      icon: <FaChartPie />,
    },
    {
      path: "/patients",
      label: "Patients",
      emoji: "🧑‍🤝‍🧑",
      icon: <FaUsers />,
    },
    {
      path: "/doctors",
      label: "Doctors",
      emoji: "👨‍⚕️",
      icon: <FaUserMd />,
    },
    {
      path: "/nurses",
      label: "Nurses",
      emoji: "👩‍⚕️",
      icon: <FaUserNurse />,
    },
    {
      path: "/receptionists",
      label: "Receptionists",
      emoji: "👩‍💼",
      icon: <FaConciergeBell />,
    },
    {
      path: "/rooms",
      label: "Rooms",
      emoji: "🛏️",
      icon: <FaBed />,
    },
    {
      path: "/inventory",
      label: "Inventory",
      emoji: "📦",
      icon: <FaBoxes />,
    },
    {
      path: "/prescriptions",
      label: "Prescriptions",
      emoji: "💊",
      icon: <FaPrescription />,
    },
    {
      path: "/appointments",
      label: "Appointments",
      emoji: "📅",
      icon: <FaCalendarCheck />,
    },
    {
      path: "/billing",
      label: "Billing",
      emoji: "💳",
      icon: <FaFileInvoiceDollar />,
    },
    {
      path: "/medicines",
      label: "Pharmacy",
      emoji: "💊",
      icon: <FaCapsules />,
    },
    {
      path: "/medical-records",
      label: "Medical Records",
      emoji: "🩺",
      icon: <FaFileMedical />,
    },
    {
      path: "/notifications",
      label: "Notifications",
      emoji: "🔔",
      icon: <FaBell />,
    },
    {
      path: "/audit",
      label: "Audit Logs",
      emoji: "📋",
      icon: <FaClipboardList />,
    },
    {
      path: "/reports",
      label: "Reports",
      emoji: "📈",
      icon: <FaChartBar />,
    },
  ];

  const closeMobileMenu = () => setMenuOpen(false);

  return (
    <>
      {/* MOBILE MENU BUTTON */}
      <button
        type="button"
        className="sidebar-mobile-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle sidebar"
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* MOBILE OVERLAY */}
      <div
        className={`sidebar-overlay ${menuOpen ? "show" : ""}`}
        onClick={closeMobileMenu}
      />

      {/* MAIN SIDEBAR */}
      <aside
        className={`medcore-sidebar
                    ${menuOpen ? "sidebar-open" : ""}
                    ${collapsed ? "sidebar-collapsed" : ""}`}
      >
        {/* BRAND */}
        <div className="sidebar-brand-area">
          <NavLink
            to="/analytics"
            className="sidebar-brand"
            onClick={closeMobileMenu}
          >
            <div className="brand-logo">
              <FaHospital />
              <span className="brand-pulse"></span>
            </div>

            <div className="brand-details">
              <h3>
                MedCore <span>HMS</span>
              </h3>
              <small>Healthcare Management</small>
            </div>
          </NavLink>

          <button
            type="button"
            className="sidebar-collapse-btn"
            onClick={() => setCollapsed(!collapsed)}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <FaChevronRight /> : <FaChevronLeft />}
          </button>
        </div>

        {/* WELCOME SECTION */}
        <div className="sidebar-welcome">
          <div className="welcome-icon">
            <FaHeartbeat />
          </div>

          <div className="welcome-text">
            <strong>Welcome Back, {adminName} 👋</strong>
            <span>Hospital Admin Panel</span>
          </div>
        </div>

        {/* MENU HEADING */}
        <div className="sidebar-menu-heading">
          <span>WORKSPACE</span>
          <span className="menu-heading-line"></span>
        </div>

        {/* NAVIGATION */}
        <nav className="sidebar-navigation">
          {navItems.map((item, index) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/analytics"}
              onClick={closeMobileMenu}
              title={collapsed ? `${item.emoji} ${item.label}` : ""}
              style={{ "--item-index": index }}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <span className="sidebar-link-icon">{item.icon}</span>

              <span className="sidebar-link-emoji">{item.emoji}</span>

              <span className="sidebar-link-label">{item.label}</span>

              <span className="sidebar-link-arrow">›</span>
            </NavLink>
          ))}
        </nav>

        {/* BOTTOM AREA */}
        <div className="sidebar-bottom">
          <div className="sidebar-online-card">
            <div className="online-icon">
              <FaHeartbeat />
            </div>

            <div className="online-details">
              <strong>System Healthy</strong>
              <span>
                <FaCircle /> All services online
              </span>
            </div>
          </div>

          <button
            type="button"
            className="sidebar-logout"
            onClick={handleLogout}
          >
            <FaSignOutAlt />
            <span>Logout</span>
            <span className="logout-emoji">🚪</span>
          </button>

          <div className="sidebar-footer">
            <span>✨</span> MedCore HMS © 2026
          </div>
        </div>
      </aside>
    </>
  );
}

export default Navbar;
