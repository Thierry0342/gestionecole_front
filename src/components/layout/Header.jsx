// src/components/layout/Header.jsx
import React from 'react';
import { FaSearch, FaChevronDown, FaUser } from 'react-icons/fa';

export default function Header() {
  return (
    <header className="header">
      <div className="search-bar">
        <FaSearch color="#c5c7cd" />
        <input type="text" placeholder="Rechercher..." />
      </div>
      <div className="user-profile">
         <div className="user-profile-avatar">
            <FaUser color="#c5c7cd" size={20} />
         </div>
         <span>Admin</span>
         <FaChevronDown size={14} color="#9fa2b4" />
      </div>
    </header>
  );
}