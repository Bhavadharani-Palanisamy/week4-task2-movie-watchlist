import React from "react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        🎬 Cine<span>Vault</span>
      </div>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#movies">My Collection</a>
        <a href="#about">About</a>
      </div>

      <div className="nav-tag">
        YOUR PERSONAL CINEMA
      </div>
    </nav>
  );
}

export default Navbar;