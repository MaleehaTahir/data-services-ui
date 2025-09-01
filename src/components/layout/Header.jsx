import React, { useState, useRef, useEffect } from 'react';
import logo from '../../assets/aspen-logo-white.png';

const Header = ({ onContactClick, onAboutClick }) => {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);

  // Close top-right menu on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setShowMenu(false);
    };
    if (showMenu) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showMenu]);

  return (
    <div className="top-banner">
      <img src={logo} alt="Logo" className="banner-logo" />
      <div className="menu-wrapper" ref={menuRef}>
        <button className="ellipsis-button" onClick={() => setShowMenu((p) => !p)} aria-label="Menu">
          &#x22EE;
        </button>
        {showMenu && (
          <div className="dropdown-menu">
            <button onClick={onContactClick}>Contact Data Team</button>
            <button onClick={onAboutClick}>About</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Header;
