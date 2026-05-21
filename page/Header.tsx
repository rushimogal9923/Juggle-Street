import React from "react";
import logo from "../assets/juggle_white.png";
import "./Header.css";

const Header = () => {
  return (
    <div className="login-header">
      <img src={logo} alt="Juggle St." className="login-header-logo" />
    </div>
  );
};

export default Header;
