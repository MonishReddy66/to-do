import React from 'react';
import { Link } from 'react-router-dom';
import { CheckSquare } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-content">
        <Link to="/" className="navbar-brand">
          <CheckSquare className="navbar-icon" size={24} />
          <span>TaskMaster</span>
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
