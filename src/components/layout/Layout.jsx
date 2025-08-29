import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const Layout = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="layout-container">
      {/* On passe toujours la prop isScrolled à la Navbar */}
      <Navbar isScrolled={isScrolled} />
      {/* On retire la classe conditionnelle d'ici */}
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;