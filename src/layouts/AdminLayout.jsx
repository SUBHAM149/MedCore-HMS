
import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  FaHospital, FaThLarge, FaUserInjured, FaUserMd,
  FaCalendarCheck, FaCapsules, FaFileInvoiceDollar,
  FaChartBar, FaBell, FaSearch, FaBars, FaCog,
  FaSignOutAlt
} from 'react-icons/fa';

const navigation = [
  { title: 'Dashboard', path: '/dashboard', icon: <FaThLarge /> },
  { title: 'Patients', path: '/patients', icon: <FaUserInjured /> },
  { title: 'Doctors', path: '/doctors', icon: <FaUserMd /> },
  { title: 'Appointments', path: '/appointments', icon: <FaCalendarCheck /> },
  { title: 'Pharmacy', path: '/pharmacy', icon: <FaCapsules /> },
  { title: 'Billing', path: '/billing', icon: <FaFileInvoiceDollar /> },
  { title: 'Reports', path: '/reports', icon: <FaChartBar /> }
];

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-shell">
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-icon"><FaHospital /></div>
          <div>
            <h4>MedCore</h4>
            <span>HOSPITAL MANAGEMENT</span>
          </div>
        </div>

        <div className="menu-label">MAIN MENU</div>

        <nav className="sidebar-nav">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'active' : ''}`
              }
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.title}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <NavLink to="/settings" className="nav-item">
            <FaCog className="nav-icon" />
            Settings
          </NavLink>
          <button className="nav-item logout-button" type="button">
            <FaSignOutAlt className="nav-icon" />
            Logout
          </button>
          <div className="sidebar-version">MedCore HMS v1.0.0</div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button
              className="mobile-menu"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Toggle menu"
            >
              <FaBars />
            </button>
            <div className="search-box">
              <FaSearch />
              <input type="text" placeholder="Search anything..." />
            </div>
          </div>

          <div className="topbar-right">
            <button className="notification-button" aria-label="Notifications">
              <FaBell />
              <span className="notification-dot"></span>
            </button>

            <div className="profile">
              <div className="profile-avatar">SA</div>
              <div className="profile-info">
                <strong>Super Admin</strong>
                <span>Administrator</span>
              </div>
            </div>
          </div>
        </header>

        <section className="page-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}

export default AdminLayout;
