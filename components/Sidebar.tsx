import React from "react";
import "./Sidebar.css";
import logo from "../assets/juggle-st-transparent-card.png";
import batmanImg from "../assets/BATMAN.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSearch,
  faCalendarAlt,
  faArrowRightArrowLeft,
  faCommentDots,
  faStar,
  faIdCard,
  faCircleQuestion,
  faGift,
  faPenToSquare,
  faChevronDown,
} from "@fortawesome/free-solid-svg-icons";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

interface SidebarProps {
  activeNav: string;
  onNavClick: (label: string) => void;
  onCreateUser: () => void;
  userName?: string;
}

const NAV_ITEMS: { label: string; icon: IconDefinition; hasArrow?: boolean }[] =
  [
    { label: "Discover Helpers Near Me", icon: faSearch },
    { label: "Manage My Jobs", icon: faCalendarAlt },
    { label: "Pay My Helpers", icon: faArrowRightArrowLeft, hasArrow: true },
    { label: "Chat With Helper", icon: faCommentDots },
    { label: "Rate A Helper", icon: faStar },
  ];

const BOTTOM_ITEMS: { label: string; icon: IconDefinition; extra?: string }[] =
  [
    { label: "Employee Benefits", icon: faIdCard },
    { label: "Need Help?", icon: faCircleQuestion, extra: "Message Our team" },
    { label: "Get $10 for each friend you refer", icon: faGift },
  ];

const Sidebar: React.FC<SidebarProps> = ({
  activeNav,
  onNavClick,
  onCreateUser,
  userName,
}) => {
  return (
    <aside className="sidebar">
      <div className="dash-brand">
        <img src={logo} alt="Juggle St." className="header-logo" />
      </div>

      <div className="user-row">
        <div className="user-avatar-wrapper">
          <img src={batmanImg} alt="User" className="user-avatar-img" />
          <span className="avatar-online-dot" />
        </div>
        <span className="user-name">Hi {userName || "name"}</span>
      </div>
      <hr className="side-divider" />
      <button className="post-btn" onClick={onCreateUser}>
        <FontAwesomeIcon icon={faPenToSquare} />
        Add New User
      </button>

      <div className="nav-section">
        {NAV_ITEMS.map(({ label, icon, hasArrow }) => (
          <div
            key={label}
            className={`nav-item ${activeNav === label ? "active" : ""}`}
            onClick={() => onNavClick(label)}
          >
            <span className="nav-icon">
              <FontAwesomeIcon icon={icon} />
            </span>
            <span className="nav-label">{label}</span>
            {hasArrow && (
              <span className="arrow-icon">
                <FontAwesomeIcon icon={faChevronDown} />
              </span>
            )}
            {activeNav === label && <span className="active-dot" />}
          </div>
        ))}
      </div>

      <hr className="divider" />

      <div className="bottom-section">
        {BOTTOM_ITEMS.map(({ label, icon, extra }) => (
          <div key={label} className="bottom-item">
            <span className="nav-icon">
              <FontAwesomeIcon icon={icon} />
            </span>
            <span className="bottom-label">
              {label}
              {extra && <span className="extra-link"> {extra}</span>}
            </span>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
