
import React from "react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <span className="brand-icon">🍲</span>
        <h2>Recipe<span>Hub</span></h2>
      </div>

      <div className="nav-links">
        <a href="#home" className="active">Home</a>
        <a href="#recipes">Explore Recipes</a>
        <a href="#favorites">My Favorites</a>
      </div>

      <div className="nav-profile">
        <span className="profile-icon">👩‍🍳</span>
        <span>Food Lover</span>
      </div>
    </nav>
  );
}

export default Navbar;
