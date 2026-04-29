import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">Header</div>
      <div className="header-right">
        <Link to="/">Login</Link>
        <Link to="/profile">Profile</Link>
      </div>
    </header>
  );
};

export default Header;