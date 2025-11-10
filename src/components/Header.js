import React, { useContext, useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { StoreContext } from "../context/StoreContext";

const Header = () => {
  const { state, logoutUser } = useContext(StoreContext);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const cartItemCount = state.cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  const handleLogout = () => {
    logoutUser();
    setIsDropdownOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);

  // Cart Icon SVG - Minimalist shopping cart with curved handle
  const CartIcon = () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Cart basket - rectangular shape */}
      <rect x="4" y="6" width="14" height="12" rx="1"></rect>
      {/* Curved handle extending up and to the right */}
      <path d="M4 8 Q2 6 2 4 Q2 2 4 2 Q6 2 6 4" strokeLinecap="round"></path>
      {/* Base lines (wheels) - two short horizontal lines at bottom */}
      <line x1="7" y1="18" x2="9" y2="18" strokeLinecap="round"></line>
      <line x1="15" y1="18" x2="17" y2="18" strokeLinecap="round"></line>
    </svg>
  );

  // User Icon SVG - Minimalist user profile
  const UserIcon = () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Head (circle) */}
      <circle cx="12" cy="8" r="3.5"></circle>
      {/* Body (rounded trapezoid/shoulders) */}
      <path d="M6 21c0-3.314 2.686-6 6-6s6 2.686 6 6" strokeLinecap="round"></path>
    </svg>
  );

  return (
    <nav className="navbar navbar-expand-lg navbar-modern">
      <div className="container">
        <Link className="navbar-brand" to="/">
          SNEAKER
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          onClick={toggleNav}
          aria-controls="navbarNav"
          aria-expanded={isNavOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse ${isNavOpen ? "show" : ""}`} id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <Link className="nav-link" to="/" onClick={() => setIsNavOpen(false)}>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/products" onClick={() => setIsNavOpen(false)}>
                Products
              </Link>
            </li>
            {state.user?.role !== "admin" && (
              <li className="nav-item">
                <Link
                  className="nav-link position-relative icon-link"
                  to="/cart"
                  onClick={() => setIsNavOpen(false)}
                >
                  <CartIcon />
                  {cartItemCount > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-black cart-badge">
                      {cartItemCount}
                    </span>
                  )}
                </Link>
              </li>
            )}
            {state.isAuthenticated ? (
              <>
                {state.user?.role === "admin" && (
                  <li className="nav-item">
                    <Link className="nav-link" to="/admin" onClick={() => setIsNavOpen(false)}>
                      Admin
                    </Link>
                  </li>
                )}
                <li className="nav-item dropdown" ref={dropdownRef}>
                  <button
                    className="nav-link icon-link dropdown-toggle-btn"
                    type="button"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    aria-expanded={isDropdownOpen}
                  >
                    <UserIcon />
                  </button>
                  <div
                    className={`dropdown-menu user-dropdown ${isDropdownOpen ? "show" : ""}`}
                  >
                    <div className="dropdown-header">
                      <div className="user-info">
                        <div className="user-name">{state.user?.name || state.user?.username}</div>
                        <div className="user-role">
                          {state.user?.role === "admin" ? "Administrator" : "Customer"}
                        </div>
                      </div>
                    </div>
                    <div className="dropdown-divider"></div>
                    <button className="dropdown-item logout-btn" onClick={handleLogout}>
                      Logout
                    </button>
                  </div>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <Link className="nav-link" to="/login" onClick={() => setIsNavOpen(false)}>
                  Login
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
