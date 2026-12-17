import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, Bell, Coins, Sparkles, User, LogOut, RefreshCw, ChevronDown, Check, ArrowRight, BookOpen, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SkillSwapLogo, Starburst } from '../common/GraphicAccents';

export const Navbar = () => {
  const {
    currentUser,
    notifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    setGlobalSearchOpen,
    users,
    switchUser,
    resetDemoState
  } = useApp();

  const [notifOpen, setNotifOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const notifRef = useRef(null);
  const profileRef = useRef(null);
  const navigate = useNavigate();

  const unreadCount = notifications.filter(n => !n.read).length;

  // Close dropdowns on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileMenuOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setNotifOpen(false);
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navLinks = [
    { name: 'Discover', path: '/discover' },
    { name: 'AI Matches', path: '/matches', badge: 'AI' },
    { name: 'Exchanges', path: '/exchanges' },
    { name: 'Community', path: '/community' },
    { name: 'Services', path: '/services' },
    { name: 'Passport', path: '/passport' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-cream-100/95 backdrop-blur-md border-b-2 border-charcoal-900 select-none">
      {/* Top micro campus bar */}
      <div className="bg-charcoal-900 text-cream-50 text-[11px] font-mono py-1 px-4 sm:px-8 flex justify-between items-center border-b border-charcoal-800">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-cream-200">CAMPUS NETWORK ACTIVE:</span>
          <span className="font-bold text-sun-400">{currentUser.college}</span>
          <span className="hidden md:inline text-charcoal-400">|</span>
          <span className="hidden md:inline text-cream-300">Over 1,280+ active peer skill exchanges this semester</span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/college" className="hover:text-coral-400 font-bold transition-colors">
            🏫 College SaaS Portal
          </Link>
          <span className="text-charcoal-600">/</span>
          <Link to="/admin" className="hover:text-coral-400 transition-colors">
            Admin
          </Link>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link to="/dashboard" className="flex-shrink-0">
          <SkillSwapLogo size="md" />
        </Link>

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `px-3 py-1.5 font-display text-sm font-bold tracking-tight transition-all border border-transparent flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-charcoal-900 text-cream-50 border-charcoal-900 shadow-editorial-sm'
                    : 'text-charcoal-900 hover:bg-cream-200 hover:border-charcoal-900'
                }`
              }
            >
              {link.name}
              {link.badge && (
                <span className="px-1 py-0.2 text-[9px] font-mono bg-coral-500 text-white rounded-xs">
                  {link.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Action Icons & Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Search Button */}
          <button
            type="button"
            aria-label="Open global search"
            onClick={() => setGlobalSearchOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 bg-white border-2 border-charcoal-900 shadow-editorial-sm hover:bg-cream-50 text-xs font-mono text-charcoal-700 transition-all active:translate-x-0.5 active:translate-y-0.5"
            title="Search (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-charcoal-900" />
            <span className="hidden sm:inline">Search skills...</span>
            <kbd className="hidden sm:inline-block px-1 py-0.2 bg-cream-200 text-[10px] border border-charcoal-300 font-bold">
              ⌘K
            </kbd>
          </button>

          {/* Credits Balance Pill */}
          <Link
            to="/credits"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-sun-400 border-2 border-charcoal-900 shadow-editorial-sm hover:bg-sun-500 transition-all active:translate-x-0.5 active:translate-y-0.5 group"
            title="Skill Credits Wallet"
          >
            <Coins className="w-4 h-4 text-charcoal-900 group-hover:rotate-12 transition-transform" />
            <span className="font-mono text-xs font-black text-charcoal-900">
              {currentUser.credits} <span className="hidden sm:inline font-bold">CR</span>
            </span>
          </Link>

          {/* Notification Bell Dropdown */}
          <div className="relative" ref={notifRef}>
            <button
              type="button"
              aria-label={`Notifications (${unreadCount} unread)`}
              aria-expanded={notifOpen}
              aria-haspopup="true"
              onClick={() => setNotifOpen(!notifOpen)}
              className="relative p-2 bg-white border-2 border-charcoal-900 shadow-editorial-sm hover:bg-cream-200 transition-all active:translate-x-0.5 active:translate-y-0.5"
            >
              <Bell className="w-4 h-4 text-charcoal-900" />
              {unreadCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-coral-500 text-white font-mono text-[10px] font-bold flex items-center justify-center border border-charcoal-900">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notification Drawer */}
            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border-2 border-charcoal-900 shadow-editorial-lg z-50 animate-fade-in">
                <div className="border-b-2 border-charcoal-900 bg-cream-200 px-4 py-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-display font-bold text-sm text-charcoal-900">Notifications</span>
                    {unreadCount > 0 && (
                      <span className="bg-coral-500 text-white text-[10px] font-mono px-1.5 py-0.2 font-bold">
                        {unreadCount} NEW
                      </span>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllNotificationsAsRead}
                      className="font-mono text-[11px] text-coral-600 hover:text-coral-800 font-bold uppercase tracking-wider underline"
                    >
                      Mark all read
                    </button>
                  )}
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-cream-300">
                  {notifications.length === 0 ? (
                    <div className="p-6 text-center text-xs font-mono text-charcoal-500">
                      No notifications yet.
                    </div>
                  ) : (
                    notifications.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => {
                          markNotificationAsRead(n.id);
                          setNotifOpen(false);
                          if (n.link) navigate(n.link);
                        }}
                        className={`w-full p-3 text-left transition-colors cursor-pointer hover:bg-cream-100 block ${
                          !n.read ? 'bg-coral-50/60 font-semibold' : 'bg-white'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs font-display font-bold text-charcoal-900">{n.title}</p>
                          <span className="text-[10px] font-mono text-charcoal-500 whitespace-nowrap">{n.time}</span>
                        </div>
                        <p className="text-xs text-charcoal-700 mt-1 font-sans">{n.message}</p>
                      </button>
                    ))
                  )}
                </div>

                <div className="border-t-2 border-charcoal-900 bg-cream-100 p-2 text-center">
                  <Link
                    to="/exchanges"
                    onClick={() => setNotifOpen(false)}
                    className="font-mono text-xs text-charcoal-800 font-bold hover:text-coral-600 inline-flex items-center gap-1"
                  >
                    View All Exchanges <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Avatar & Switcher */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              aria-label={`Account menu for ${currentUser.name}`}
              aria-expanded={profileMenuOpen}
              aria-haspopup="true"
              onClick={() => setProfileMenuOpen(!profileMenuOpen)}
              className="flex items-center gap-2 p-1 bg-white border-2 border-charcoal-900 shadow-editorial-sm hover:bg-cream-100 transition-all active:translate-x-0.5 active:translate-y-0.5"
            >
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-7 h-7 rounded-sm object-cover border border-charcoal-900"
              />
              <span className="hidden md:inline font-display font-bold text-xs text-charcoal-900">
                {currentUser.name.split(' ')[0]}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-charcoal-700" />
            </button>

            {/* Profile Dropdown Menu */}
            {profileMenuOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-white border-2 border-charcoal-900 shadow-editorial-lg z-50 animate-fade-in">
                {/* User Card info */}
                <div className="p-4 border-b-2 border-charcoal-900 bg-cream-100">
                  <div className="flex items-center gap-3">
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      className="w-10 h-10 border-2 border-charcoal-900 object-cover"
                    />
                    <div>
                      <h4 className="font-display font-bold text-sm text-charcoal-900">{currentUser.name}</h4>
                      <p className="font-mono text-[11px] text-charcoal-600">{currentUser.college}</p>
                      <div className="flex items-center gap-1.5 mt-1 font-mono text-[10px] text-emerald-800 bg-emerald-100 px-1.5 py-0.2 inline-flex border border-emerald-300 font-bold">
                        <ShieldCheck className="w-3 h-3" /> Rep: {currentUser.reputation} / 5.0
                      </div>
                    </div>
                  </div>
                </div>

                {/* Primary Nav Links */}
                <div className="p-2 border-b-2 border-charcoal-900 font-display text-sm font-semibold space-y-1">
                  <Link
                    to={`/profile/${currentUser.username}`}
                    onClick={() => setProfileMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-1.5 hover:bg-cream-200 text-charcoal-900"
                  >
                    <User className="w-4 h-4 text-coral-500" /> View Public Profile
                  </Link>
                  <Link
                    to="/passport"
                    onClick={() => setProfileMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-1.5 hover:bg-cream-200 text-charcoal-900"
                  >
                    <BookOpen className="w-4 h-4 text-sun-500" /> Digital Skill Passport
                  </Link>
                  <Link
                    to="/settings"
                    onClick={() => setProfileMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-1.5 hover:bg-cream-200 text-charcoal-900"
                  >
                    <span>⚙️</span> Settings & Preferences
                  </Link>
                </div>

                {/* Demo Switch Persona */}
                <div className="p-3 bg-cream-50 border-b-2 border-charcoal-900">
                  <p className="font-mono text-[10px] uppercase font-bold text-charcoal-500 mb-2">
                    Switch Demo Persona:
                  </p>
                  <div className="space-y-1 max-h-36 overflow-y-auto">
                    {users.slice(0, 4).map(u => (
                      <button
                        key={u.id}
                        onClick={() => {
                          switchUser(u.id);
                          setProfileMenuOpen(false);
                        }}
                        className={`w-full text-left px-2 py-1 text-xs font-mono flex items-center justify-between border ${
                          u.id === currentUser.id
                            ? 'bg-charcoal-900 text-cream-50 border-charcoal-900 font-bold'
                            : 'bg-white hover:bg-cream-200 text-charcoal-900 border-charcoal-300'
                        }`}
                      >
                        <span className="truncate">{u.name} ({u.college.split(' ')[0]})</span>
                        {u.id === currentUser.id && <Check className="w-3 h-3 text-coral-400 ml-1" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Reset demo */}
                <div className="p-2 bg-cream-100 flex items-center justify-between">
                  <button
                    onClick={() => {
                      resetDemoState();
                      setProfileMenuOpen(false);
                    }}
                    className="flex items-center gap-1 text-[11px] font-mono font-bold text-charcoal-600 hover:text-coral-600 px-2 py-1"
                  >
                    <RefreshCw className="w-3 h-3" /> Reset Demo
                  </button>
                  <Link
                    to="/"
                    onClick={() => setProfileMenuOpen(false)}
                    className="flex items-center gap-1 text-[11px] font-mono font-bold text-red-600 hover:text-red-800 px-2 py-1"
                  >
                    <LogOut className="w-3 h-3" /> Logout
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
