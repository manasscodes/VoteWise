import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const navItems = [
    { name: 'Timeline', path: '/' },
    { name: 'Voter Guide', path: '/guide' },
    { name: 'Ask', path: '/chat' },
    { name: 'Quiz', path: '/quiz' },
  ];

  return (
    <nav className="w-full bg-[#1A1A1A] border-b border-[#2A2A2A] sticky top-0 z-50 block">
      <div className="max-w-3xl mx-auto px-6 py-4 flex justify-between items-center">
        <NavLink to="/" className="text-white font-bold text-xl tracking-tight">
          VoteWise<span className="text-[#FF6B00]">.</span>
        </NavLink>
        <div className="flex gap-6">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => 
                `text-sm font-medium transition-colors pb-1 border-b-2 ${
                  isActive 
                    ? 'text-[#FF6B00] border-[#FF6B00]' 
                    : 'text-[#888888] border-transparent hover:text-white'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
