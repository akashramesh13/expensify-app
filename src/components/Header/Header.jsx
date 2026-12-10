import React, { useEffect, useRef, useState } from "react";
import "./Header.scss";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase/firebase";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import ConfirmDialog from "../ConfirmDialog/ConfirmDialog";

function getInitials(displayName, email) {
  const source = (displayName || email || "U").trim();
  const parts = source.split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

const Header = () => {
  const { displayName, email, photoURL } = useSelector((state) => state.auth);
  const [menuOpen, setMenuOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const handleLogout = () => {
    setConfirmLogoutOpen(false);
    return signOut(auth);
  };

  const initials = getInitials(displayName, email);

  return (
    <>
      <header className="navbar">
        <div className="navbar__left">
          <Link className="navbar__brand" to="/dashboard">
            Expensify
          </Link>
        </div>
        <div className="navbar__right">
          <ThemeToggle />
          <div className="account-menu" ref={menuRef}>
            <button
              type="button"
              className="account-menu__trigger"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              aria-label="Account menu"
            >
              {photoURL && !imgError ? (
                <img
                  src={photoURL}
                  alt={displayName || "Account"}
                  className="account-menu__avatar"
                  onError={() => setImgError(true)}
                  referrerPolicy="no-referrer"
                />
              ) : (
                <span className="account-menu__initials" aria-hidden="true">
                  {initials}
                </span>
              )}
              <svg
                className={`account-menu__chevron${menuOpen ? " is-open" : ""}`}
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            {menuOpen && (
              <div className="account-dropdown" role="menu">
                {(displayName || email) && (
                  <div className="account-dropdown__header">
                    {displayName && (
                      <p className="account-dropdown__name">{displayName}</p>
                    )}
                    {email && (
                      <p className="account-dropdown__email">{email}</p>
                    )}
                  </div>
                )}
                <button
                  type="button"
                  role="menuitem"
                  className="account-dropdown__logout"
                  onClick={() => {
                    setMenuOpen(false);
                    setConfirmLogoutOpen(true);
                  }}
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                  </svg>
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <ConfirmDialog
        isOpen={confirmLogoutOpen}
        onClose={() => setConfirmLogoutOpen(false)}
        onConfirm={handleLogout}
        title="Sign out of Expensify?"
        message="You can sign back in anytime with your Google account."
        confirmText="Sign Out"
        cancelText="Cancel"
        destructive
      />
    </>
  );
};

export default Header;
