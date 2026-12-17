import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Compass, Sparkles, Repeat, MessageSquare, User } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const MobileNav = () => {
  const { currentUser, exchanges } = useApp();
  const activeExchangesCount = exchanges.filter(e => e.status === 'In Progress' || e.status === 'Scheduled').length;

  const items = [
    { name: 'Home', path: '/dashboard', icon: Home },
    { name: 'Discover', path: '/discover', icon: Compass },
    { name: 'Matches', path: '/matches', icon: Sparkles, highlight: true },
    { name: 'Exchanges', path: '/exchanges', icon: Repeat, badge: activeExchangesCount > 0 ? activeExchangesCount : null },
    { name: 'Messages', path: '/messages', icon: MessageSquare },
    { name: 'Profile', path: `/profile/${currentUser.username}`, icon: User }
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-cream-50 border-t-2 border-charcoal-900 shadow-editorial-lg select-none"
    >
      <div className="grid grid-cols-6 h-16 items-center px-1">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center py-1.5 transition-colors relative ${
                  isActive
                    ? 'text-coral-600 font-extrabold'
                    : 'text-charcoal-700 hover:text-charcoal-900'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className="relative">
                    <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />
                    {item.badge && (
                      <span className="absolute -top-1.5 -right-2 bg-coral-500 text-white font-mono text-[9px] w-4 h-4 rounded-full flex items-center justify-center border border-charcoal-900 font-bold">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] font-mono tracking-tight mt-1 font-bold">
                    {item.name}
                  </span>
                  {isActive && (
                    <span className="absolute bottom-0 w-8 h-1 bg-coral-500 rounded-t-sm" />
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
