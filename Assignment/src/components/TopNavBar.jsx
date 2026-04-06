import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const TopNavBar = () => {
  const location = useLocation();

  // Enhanced magnetic effect with scale
  useEffect(() => {
    const buttons = document.querySelectorAll('.magnetic-effect');
    const handlers = [];

    buttons.forEach((btn) => {
      const handleMouseMove = (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px) scale(1.05)`;
      };
      const handleMouseLeave = () => {
        btn.style.transform = 'translate(0px, 0px) scale(1)';
      };

      btn.addEventListener('mousemove', handleMouseMove);
      btn.addEventListener('mouseleave', handleMouseLeave);
      handlers.push({ btn, handleMouseMove, handleMouseLeave });
    });

    return () => {
      handlers.forEach(({ btn, handleMouseMove, handleMouseLeave }) => {
        btn.removeEventListener('mousemove', handleMouseMove);
        btn.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, [location.pathname]);

  const getLinkClass = (path) => {
    const isActive = location.pathname === path;
    const baseClass = "font-headline tracking-tight text-body-large transition-all duration-300 cursor-pointer hover:scale-105 ";
    if (isActive) {
      return baseClass + "text-[#FF4F00] font-bold border-b-2 border-[#FF4F00] pb-1";
    }
    return baseClass + "text-black opacity-80 hover:text-[#FF4F00]";
  };

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav shadow-[0_20px_40px_rgba(0,0,0,0.04)] no-line-rule">
      <div className="flex justify-between items-center px-6 md:px-12 py-5 max-w-[1920px] mx-auto">
        <Link to="/" className="cursor-pointer">
          <img src="/Black_bg_devantra_logo.png" alt="Devantra Logo" className="h-8" />
        </Link>
        <div className="hidden md:flex items-center space-x-12">
          <Link to="/" className={getLinkClass('/')}>
            Gallery
          </Link>
          <span
            className="font-headline tracking-tight text-body-large text-black opacity-80 hover:scale-105 hover:text-[#FF4F00] transition-all duration-300 cursor-pointer"
          >
            Philosophy
          </span>
          <Link to="/studio" className={getLinkClass('/studio')}>
            Studio
          </Link>
          <Link to="/case-studies" className={getLinkClass('/case-studies')}>
            Archives
          </Link>
        </div>
        <Link to="/inquire">
          <button className="bg-[#FF4F00] text-white px-8 py-3 rounded-full font-headline font-bold text-sm uppercase tracking-widest hover:shadow-lg transition-all duration-300 magnetic-effect hover:-translate-y-1 block">
            Inquire
          </button>
        </Link>
      </div>
    </nav>
  );
};

export default TopNavBar;
