import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [contactActive, setContactActive] = useState(
    () => location.pathname === '/' && location.hash === '#contact'
  );
  const contactClickAtRef = useRef(0);
  const onHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      if (
        location.pathname === '/' &&
        window.scrollY < 120 &&
        Date.now() - contactClickAtRef.current > 1200
      ) {
        setContactActive(false);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    setOpen(false);
    setContactActive(location.pathname === '/' && location.hash === '#contact');
  }, [location.pathname, location.hash]);

  const solid = !onHome || scrolled;
  const text = solid ? 'text-[#102c1c]' : 'text-white';
  const homeActive = onHome && !contactActive;

  const handleContactClick = (e) => {
    e.preventDefault();
    setOpen(false);
    contactClickAtRef.current = Date.now();
    setContactActive(true);
    if (onHome) {
      const element = document.querySelector('#contact');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        window.history.pushState(null, '', '#contact');
      }
    } else {
      navigate('/#contact');
    }
  };

  const handleHomeClick = (e) => {
    setOpen(false);
    setContactActive(false);
    if (onHome) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.pushState(null, '', '/');
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-5">
      <motion.nav
        layout
        className={`mx-auto flex max-w-[1500px] items-center justify-between rounded-full px-4 py-3 transition-all duration-500 md:px-6 ${
          solid
            ? 'bg-[#fffdf8]/95 shadow-[0_12px_40px_rgba(16,44,28,0.08)] backdrop-blur-xl'
            : 'bg-white/5 backdrop-blur-[2px]'
        }`}
      >
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={handleHomeClick}
          className={`flex min-w-0 items-center gap-2.5 sm:gap-3 ${text} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d6b3e] rounded-full`}
        >
          <span
            className={`grid h-8 w-8 flex-shrink-0 place-items-center rounded-full sm:h-9 sm:w-9 ${
              solid ? 'bg-[#eef2ec]' : 'bg-white'
            }`}
          >
            <img src="/tulasi-logo-icon.png" alt="Tulasi Foundation" className="h-5 w-5 object-contain sm:h-6 sm:w-6" />
          </span>
          <span className="leading-none">
            <span className="block text-[12px] font-semibold tracking-[0.2em] sm:text-[13px] sm:tracking-[0.22em]">TULASI</span>
            <span className="mt-1 block text-[7.5px] tracking-[0.3em] opacity-70 sm:text-[8px] sm:tracking-[0.34em]">FOUNDATION</span>
          </span>
        </Link>

        {/* Desktop & Tablet Navigation: Home, About Us, Our Projects, Partner With Us, Contact Us */}
        <div className="hidden items-center gap-4 lg:flex xl:gap-8">
          <Link
            to="/"
            onClick={handleHomeClick}
            className={`whitespace-nowrap text-xs xl:text-sm font-medium transition-opacity hover:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d6b3e] rounded-sm ${text} ${
              homeActive ? 'font-semibold underline underline-offset-8 decoration-[#1d6b3e]' : ''
            }`}
          >
            Home
          </Link>

          <Link
            to="/about"
            onClick={() => setOpen(false)}
            className={`whitespace-nowrap text-xs xl:text-sm font-medium transition-opacity hover:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d6b3e] rounded-sm ${text} ${
              location.pathname === '/about' ? 'font-semibold underline underline-offset-8 decoration-[#1d6b3e]' : ''
            }`}
          >
            About Us
          </Link>

          <Link
            to="/projects"
            onClick={() => setOpen(false)}
            className={`whitespace-nowrap text-xs xl:text-sm font-medium transition-opacity hover:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d6b3e] rounded-sm ${text} ${
              location.pathname === '/projects' ? 'font-semibold underline underline-offset-8 decoration-[#1d6b3e]' : ''
            }`}
          >
            Our Projects
          </Link>

          <Link
            to="/partnership"
            onClick={() => setOpen(false)}
            className={`whitespace-nowrap text-xs xl:text-sm font-medium transition-opacity hover:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d6b3e] rounded-sm ${text} ${
              location.pathname === '/partnership' ? 'font-semibold underline underline-offset-8 decoration-[#D6B563]' : ''
            }`}
          >
            Partner With Us
          </Link>

          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className={`whitespace-nowrap text-xs xl:text-sm font-medium transition-opacity hover:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d6b3e] rounded-sm ${text} ${
              location.pathname === '/contact' ? 'font-semibold underline underline-offset-8 decoration-[#1d6b3e]' : ''
            }`}
          >
            Contact Us
          </Link>
        </div>

        {/* Action Controls & Mobile Toggle */}
        <div className="flex items-center gap-2">
          <Link
            to={location.pathname === '/partnership' ? '/projects' : '/partnership'}
            onClick={() => setOpen(false)}
            className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-all sm:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d6b3e] ${
              solid
                ? 'bg-[#102c1c] text-white hover:bg-[#1d6b3e]'
                : 'bg-white text-[#102c1c] hover:bg-[#edf6ef]'
            }`}
          >
            <span>{location.pathname === '/partnership' ? 'Projects' : 'Partner'}</span>
            <ArrowUpRight size={13} />
          </Link>

          <a
            href={onHome ? '#contact' : '/#contact'}
            onClick={handleContactClick}
            className={`hidden items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:flex md:px-5 md:py-2.5 md:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d6b3e] ${
              solid
                ? 'bg-[#102c1c] text-white hover:bg-[#1d6b3e]'
                : 'bg-white text-[#102c1c] hover:bg-[#edf6ef]'
            }`}
          >
            Enquire <ArrowUpRight size={15} />
          </a>

          <button
            className={`grid h-9 w-9 place-items-center rounded-full sm:h-10 sm:w-10 lg:hidden ${
              solid ? 'bg-[#eef2ec] text-[#102c1c]' : 'bg-white/15 text-white'
            } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d6b3e]`}
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.nav>

      {/* Responsive Menu Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            className="mx-auto mt-2 max-h-[calc(100svh-5.5rem)] max-w-[1500px] overflow-y-auto rounded-[24px] bg-[#fffdf8] p-5 shadow-2xl sm:rounded-[28px] sm:p-6 lg:hidden"
          >
            <div className="flex flex-col">
              <Link
                to="/"
                onClick={handleHomeClick}
                className={`border-b border-black/10 py-3.5 text-xl font-medium text-[#102c1c] flex items-center justify-between sm:py-4 sm:text-2xl ${
                  homeActive ? 'font-bold text-[#1d6b3e]' : ''
                }`}
              >
                <span>Home</span>
                <ArrowUpRight size={20} className="opacity-40" />
              </Link>

              <Link
                to="/about"
                onClick={() => setOpen(false)}
                className={`border-b border-black/10 py-3.5 text-xl font-medium text-[#102c1c] flex items-center justify-between sm:py-4 sm:text-2xl ${
                  location.pathname === '/about' ? 'font-bold text-[#1d6b3e]' : ''
                }`}
              >
                <span>About Us</span>
                <ArrowUpRight size={20} className="opacity-40" />
              </Link>

              <Link
                to="/projects"
                onClick={() => setOpen(false)}
                className={`border-b border-black/10 py-3.5 text-xl font-medium text-[#102c1c] flex items-center justify-between sm:py-4 sm:text-2xl ${
                  location.pathname === '/projects' ? 'font-bold text-[#1d6b3e]' : ''
                }`}
              >
                <span>Our Projects</span>
                <ArrowUpRight size={20} className="opacity-40" />
              </Link>

              <Link
                to="/partnership"
                onClick={() => setOpen(false)}
                className={`border-b border-black/10 py-3.5 text-xl font-medium text-[#102c1c] flex items-center justify-between sm:py-4 sm:text-2xl ${
                  location.pathname === '/partnership' ? 'font-bold text-[#1d6b3e]' : ''
                }`}
              >
                <span>Partner With Us</span>
                <ArrowUpRight size={20} className="opacity-40" />
              </Link>

              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className={`border-b border-black/10 py-3.5 text-xl font-medium text-[#102c1c] flex items-center justify-between sm:py-4 sm:text-2xl ${
                  location.pathname === '/contact' ? 'font-bold text-[#1d6b3e] underline underline-offset-8 decoration-[#1d6b3e]' : ''
                }`}
              >
                <span>Contact Us</span>
                <ArrowUpRight size={20} className="opacity-40" />
              </Link>

              <a
                href={onHome ? '#contact' : '/#contact'}
                onClick={handleContactClick}
                className="mt-5 flex items-center justify-between rounded-full bg-[#1d6b3e] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#102c1c] transition-colors sm:py-4 sm:text-base"
              >
                <span>Schedule a site visit</span> <ArrowUpRight size={18} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
