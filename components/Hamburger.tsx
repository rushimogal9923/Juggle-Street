import React, { useState, useRef, useEffect } from "react";
import "./Hamburger.css";

interface HamburgerMenuProps {
  onCreateUser: () => void;
  onLogout: () => void;
}

const HamburgerMenu: React.FC<HamburgerMenuProps> = ({
  onCreateUser,
  onLogout,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node))
        setMenuOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="floating-menu-btn" ref={menuRef}>
      <button className="hamburger-btn" onClick={() => setMenuOpen((p) => !p)}>
        <span />
        <span />
        <span />
      </button>
      {menuOpen && (
        <div className="dropdown-menu">
          <button
            className="dropdown-item"
            onClick={() => {
              onCreateUser();
              setMenuOpen(false);
            }}
          >
            👤 Create New User
          </button>
          <button
            className="dropdown-item danger"
            onClick={() => {
              onLogout();
              setMenuOpen(false);
            }}
          >
            🚪 Log Out
          </button>
        </div>
      )}
    </div>
  );
};

export default HamburgerMenu;
