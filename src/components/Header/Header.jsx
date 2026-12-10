import React, { useState } from "react";
import "./Header.scss";
import { Link } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../../firebase/firebase";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import ConfirmDialog from "../ConfirmDialog/ConfirmDialog";

const Header = () => {
  const [confirmLogoutOpen, setConfirmLogoutOpen] = useState(false);

  const handleLogout = () => {
    setConfirmLogoutOpen(false);
    return signOut(auth);
  };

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
          <button
            type="button"
            className="button--link button--danger-link"
            onClick={() => setConfirmLogoutOpen(true)}
            aria-label="Logout"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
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
            <span className="show-for-desktop">Logout</span>
          </button>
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
