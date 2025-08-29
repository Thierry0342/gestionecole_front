import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import ReactDOM from 'react-dom';
import { NavLink } from "react-router-dom";
import { gsap } from "gsap";
import './Navbar.css';

import { FaUserGraduate, FaBook, FaBookOpen, FaDollarSign, FaUsers, FaBox, FaUserCog, FaDatabase, FaPlus, FaList, FaUserCheck, FaChartLine, FaClipboardList, FaFileInvoiceDollar, FaTools, FaMoneyBillWave, FaBuilding, FaSignOutAlt } from 'react-icons/fa';
import { FaWandMagicSparkles } from "react-icons/fa6";

const PageOverlay = ({ isActive, onClick }) => {
  return <div className={`page-overlay ${isActive ? 'is-active' : ''}`} onClick={onClick} />;
};

const SubmenuLink = ({ link, onSublinkClick, onToggle, isOpen }) => {
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const triggerRef = useRef(null);

  const updatePosition = () => { if (triggerRef.current) { const rect = triggerRef.current.getBoundingClientRect(); setPosition({ top: rect.bottom + 10, left: rect.left + rect.width / 2 }); } };
  useEffect(() => { if (isOpen) { updatePosition(); window.addEventListener('resize', updatePosition); return () => window.removeEventListener('resize', updatePosition); } }, [isOpen]);

  const PopoverMenu = isOpen ? ReactDOM.createPortal(
    <div className="submenu-popover open" style={{ top: `${position.top}px`, left: `${position.left}px` }}>
      <div className="submenu-list">
        {link.sublinks.map((sublink, i) => (<NavLink key={`${sublink.label}-${i}`} to={sublink.to} className="submenu-item" onClick={onSublinkClick}><span className="submenu-item-icon">{sublink.icon}</span>{sublink.label}</NavLink>))}
      </div>
    </div>, document.body) : null;

  return (<><a ref={triggerRef} href="#" onClick={(e) => { e.preventDefault(); onToggle(); }} className="nav-card-link has-submenu"><span className="nav-card-link-icon-custom">{link.icon}</span>{link.label}</a>{PopoverMenu}</>);
};

const UserProfile = () => {
  const user = { name: "ANNICET", initials: "AN" };
  const handleLogout = () => { console.log("Déconnexion..."); };

  return (
    <button className="user-profile-button" onClick={handleLogout}>
      <div className="user-info-front">
        <div className="avatar">{user.initials}</div>
        <span className="user-name">{user.name}</span>
      </div>
      <div className="logout-back">
        <FaSignOutAlt />
        <span>Déconnexion</span>
      </div>
    </button>
  );
};

const Navbar = ({ isScrolled }) => {
  const items = [
    {label:"Pédagogie",bgColor:"#0D0716",textColor:"#fff",links:[{label:"Gestion Élèves",icon:<FaUserGraduate/>,sublinks:[{label:"Inscription",to:"/eleves/inscription",icon:<FaPlus/>},{label:"Liste des élèves",to:"/eleves",icon:<FaList/>},{label:"Suivi d'absence",to:"/eleves/absences",icon:<FaUserCheck/>},{label:"Suivi pédagogique",to:"/eleves/suivi",icon:<FaChartLine/>}]},{label:"Gestion Notes",icon:<FaBook/>,sublinks:[{label:"Insertion note",to:"/notes/insertion",icon:<FaPlus/>},{label:"Résultats",to:"/notes/resultats",icon:<FaClipboardList/>},{label:"Configuration",to:"/notes/configuration",icon:<FaTools/>}]},{label:"Bibliothèque",to:"/bibliotheque",icon:<FaBookOpen/>}]},
    {label:"Administration",bgColor:"#170D27",textColor:"#fff",links:[{label:"Gestion Financière",icon:<FaDollarSign/>,sublinks:[{label:"Écolage",to:"/finances/ecolage",icon:<FaFileInvoiceDollar/>},{label:"Dépenses de l'école",to:"/finances/depenses",icon:<FaMoneyBillWave/>}]},{label:"Gestion Personnel",to:"/personnel",icon:<FaUsers/>},{label:"Gestion Matériel",to:"/materiel",icon:<FaBox/>}]},
    {label:"Paramètres",bgColor:"#271E37",textColor:"#fff",links:[{label:"Gestion Compte",to:"/compte",icon:<FaUserCog/>},{label:"Structure École",to:"/parametres/ecole",icon:<FaBuilding/>},{label:"Base de Données",to:"/database",icon:<FaDatabase/>}]}
  ];

  const [isHamburgerOpen, setIsHamburgerOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const [isFeatureSearchActive, setIsFeatureSearchActive] = useState(false);

  const navRef = useRef(null);
  const cardsRef = useRef([]);
  const tlRef = useRef(null);
  const ease = "power3.out";

  const calculateHeight = () => { const navEl=navRef.current;if(!navEl)return 260;const isMobile=window.matchMedia("(max-width: 768px)").matches;if(isMobile){const contentEl=navEl.querySelector(".card-nav-content");if(contentEl){const wasVisible=contentEl.style.visibility;contentEl.style.visibility="visible";contentEl.style.position="static";contentEl.style.height="auto";const topBar=60;const padding=16;const contentHeight=contentEl.scrollHeight;contentEl.style.visibility=wasVisible;contentEl.style.position="absolute";contentEl.style.height="100%";return topBar+contentHeight+padding}}return 260; };
  const createTimeline = () => { const navEl=navRef.current;if(!navEl)return null;gsap.set(navEl,{height:60,overflow:"hidden"});gsap.set(cardsRef.current,{y:50,opacity:0});const tl=gsap.timeline({paused:!0});tl.to(navEl,{height:calculateHeight,duration:.4,ease:ease});tl.to(cardsRef.current,{y:0,opacity:1,duration:.4,ease:ease,stagger:.08},"-=0.1");return tl; };

  useLayoutEffect(() => { let ctx = gsap.context(() => { tlRef.current = createTimeline(); }); return () => ctx.revert(); }, []);
  useLayoutEffect(() => { const handleResize=()=>{if(!tlRef.current||!isExpanded)return;const newHeight=calculateHeight();gsap.set(navRef.current,{height:newHeight});tlRef.current.progress(1,!1)};window.addEventListener("resize",handleResize);return()=>window.removeEventListener("resize",handleResize); }, [isExpanded]);

  const toggleMenu = () => { if (!tlRef.current) return; if (!isExpanded) { setIsHamburgerOpen(true); setIsExpanded(true); tlRef.current.play(0); } else { setIsHamburgerOpen(false); setOpenSubmenu(null); tlRef.current.eventCallback("onReverseComplete", () => { setIsExpanded(false); }); tlRef.current.reverse(); } };
  const handleFinalLinkClick = () => { if (isExpanded) toggleMenu(); };
  const handleSublinkClick = () => { handleFinalLinkClick(); setOpenSubmenu(null); };
  const toggleSubmenu = (cardIndex, linkIndex) => { const isAlreadyOpen = openSubmenu?.card === cardIndex && openSubmenu?.link === linkIndex; setOpenSubmenu(isAlreadyOpen ? null : { card: cardIndex, link: linkIndex }); };
  const setCardRef = (i) => (el) => { if (el) cardsRef.current[i] = el; };

  return (
    <>
      <PageOverlay isActive={openSubmenu !== null} onClick={() => setOpenSubmenu(null)} />
      <div className="card-nav-container">
        <nav ref={navRef} className={`card-nav ${isExpanded ? "open" : ""} ${isScrolled ? "scrolled" : ""}`}>
          <div className="card-nav-top">
            <div className="nav-left">
              <div className={`hamburger-menu ${isHamburgerOpen?"open":""}`} onClick={toggleMenu} role="button"><div className="hamburger-line"/><div className="hamburger-line"/></div>
              <div className="text-logo">Printania</div>
            </div>
            <div className="nav-center">
              <div className="new-search-container">
                 <svg className="search-icon-svg" fill="#6B7280" viewBox="0 0 30 30" height="22" width="22"><path d="M 13 3 C 7.4889971 3 3 7.4889971 3 13 C 3 18.511003 7.4889971 23 13 23 C 15.396508 23 17.597385 22.148986 19.322266 20.736328 L 25.292969 26.707031 A 1.0001 1.0001 0 1 0 26.707031 25.292969 L 20.736328 19.322266 C 22.148986 17.597385 23 15.396508 23 13 C 23 7.4889971 18.511003 3 13 3 z M 13 5 C 17.430123 5 21 8.5698774 21 13 C 21 17.430123 17.430123 21 13 21 C 8.5698774 21 5 17.430123 5 13 C 5 8.5698774 8.5698774 5 13 5 z"></path></svg>
                <input type="search" className="new-search-input" placeholder={isFeatureSearchActive ? "Recherche de fonctionnalité (ex: écolage)" : "Rechercher des nom, prénom..."}/>
                <div className="search-divider"></div>
                <FaWandMagicSparkles className={`assistance-icon ${isFeatureSearchActive ? "active" : ""}`} onClick={() => setIsFeatureSearchActive(!isFeatureSearchActive)}/>
              </div>
            </div>
            <div className="nav-right">
              <UserProfile />
            </div>
          </div>
          <div className="card-nav-content" aria-hidden={!isExpanded}>
            {items.map((item, cardIdx) => (
              <div key={`${item.label}-${cardIdx}`} className="nav-card" ref={setCardRef(cardIdx)} style={{ backgroundColor: item.bgColor, color: item.textColor }}>
                <div className="nav-card-label">{item.label}</div>
                <div className="nav-card-links">
                  {item.links?.map((lnk, linkIdx) => {
                    const isSubmenuOpen = openSubmenu !== null;
                    const isActive = isSubmenuOpen && openSubmenu.card === cardIdx && openSubmenu.link === linkIdx;
                    const isInactive = isSubmenuOpen && !isActive;
                    const linkWrapperClasses = ['nav-card-link-wrapper', isActive ? 'active-link' : '', isInactive ? 'inactive-link' : ''].join(' ');
                    return (<div key={`${lnk.label}-${linkIdx}`} className={linkWrapperClasses}>
                        {lnk.sublinks ? (<SubmenuLink link={lnk} onSublinkClick={handleSublinkClick} onToggle={() => toggleSubmenu(cardIdx, linkIdx)} isOpen={isActive} />)
                        : (<NavLink className="nav-card-link" to={lnk.to} onClick={handleFinalLinkClick}><span className="nav-card-link-icon-custom">{lnk.icon}</span>{lnk.label}</NavLink>)}
                      </div>);
                  })}
                </div>
              </div>
            ))}
          </div>
        </nav>
      </div>
    </>
  );
};

export default Navbar;