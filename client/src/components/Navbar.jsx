import React from 'react';
import { Link, NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <Link to="/" className="navbar-brand">
        <div className="navbar-brand-icon" aria-hidden="true">🏆</div>
        <span className="navbar-brand-text">
          Sports<span>Events</span>
        </span>
      </Link>

      <ul className="navbar-links">
        <li>
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            All Events
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/create"
            className={({ isActive }) =>
              isActive ? 'btn-nav-create active' : 'btn-nav-create'
            }
          >
            + New Event
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
