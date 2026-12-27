import { NavLink } from "react-router-dom"

import { useAuth } from "../context/AuthContext"
import logo from "../assets/tds-logo.png"

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/documents", label: "Documents" },
  { to: "/contact", label: "Contact" },
]

export default function Navbar() {
  const { fullName, isAuthenticated, isAdmin, signOut } = useAuth()
  const firstName = fullName?.trim().split(" ")[0] || "Admin"

  return (
    <header className="site-header">
      <nav className="navbar">
        <NavLink className="brand" to="/">
          <img alt="TDS Logo" className="brand-logo" src={logo} />
        </NavLink>

        <div className="nav-links">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              className={({ isActive }) => `nav-link${isActive ? " is-active" : ""}`}
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="nav-actions">
          <a className="nav-button nav-button--ghost" href="mailto:trizoneds@gmail.com">
            Email Us
          </a>

          <NavLink className="nav-button" to="/contact">
            Get In Touch
          </NavLink>

          {!isAuthenticated ? (
            <NavLink className="nav-button nav-button--ghost" to="/auth">
              Login
            </NavLink>
          ) : null}

          {isAdmin ? (
            <div className="admin-chip">
              <div className="admin-chip__identity">
                <span className="admin-chip__name">{firstName}</span>
                <span className="admin-chip__badge">Admin</span>
              </div>
              <div className="admin-chip__actions">
                <NavLink className="admin-chip__link" to="/admin">
                  Dashboard
                </NavLink>
                <button className="admin-chip__link" onClick={signOut} type="button">
                  Logout
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </nav>
    </header>
  )
}
