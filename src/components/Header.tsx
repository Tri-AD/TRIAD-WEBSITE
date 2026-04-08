import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Hire Us', path: '/hire-us' },
    { name: 'Join Us', path: '/join-us' },
    { name: 'About', path: '/about' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-2 md:py-4' : 'py-4 md:py-6'} px-4 md:px-8`}>
      {/* Outer wrapper for gradient border and glow */}
      <div className={`mx-auto max-w-7xl rounded-2xl transition-all duration-500 ${scrolled ? 'shadow-[0_10px_30px_rgba(139,92,246,0.15)] bg-gradient-to-r from-blue-500/30 via-purple-500/30 to-blue-500/30' : 'shadow-[0_0_20px_rgba(139,92,246,0.05)] bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-blue-500/20'} p-[1px]`}>
        
        {/* Inner glass container */}
        <div className={`flex justify-between items-center px-6 transition-all duration-500 ${scrolled ? 'py-3' : 'py-4'} rounded-2xl bg-[#0a0a0a]/70 backdrop-blur-xl`}>
          
          {/* Logo */}
          <Link to="/" className="relative group flex items-center">
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tighter font-display bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400 group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-500">
              TRIAD
            </h1>
            <div className="absolute -inset-2 bg-gradient-to-r from-blue-500/0 via-purple-500/20 to-blue-500/0 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          </Link>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8 text-sm font-semibold text-gray-300 tracking-widest font-display uppercase">
            {navLinks.map((link) => (
              <Link key={link.name} to={link.path} className="relative group py-2">
                <span className="relative z-10 group-hover:text-white transition-colors duration-300 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">
                  {link.name}
                </span>
                {/* Underline animation */}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-blue-400 to-purple-500 transition-all duration-300 ease-out group-hover:w-full rounded-full" />
              </Link>
            ))}
          </nav>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden relative z-10 text-gray-300 hover:text-white p-2 focus:outline-none transition-colors" 
            onClick={() => setIsOpen(!isOpen)} 
            aria-label="Toggle Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-[calc(100%+0.5rem)] left-4 right-4 p-[1px] rounded-2xl bg-gradient-to-b from-blue-500/30 to-purple-500/10 shadow-[0_20px_40px_rgba(0,0,0,0.5)] md:hidden z-40"
          >
            <div className="bg-[#0a0a0a]/95 backdrop-blur-2xl rounded-2xl overflow-hidden">
              <nav className="flex flex-col p-4 text-center font-semibold text-gray-300 font-display uppercase tracking-widest">
                {navLinks.map((link) => (
                  <Link 
                    key={link.name} 
                    to={link.path} 
                    className="block py-4 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-300 relative overflow-hidden group"
                  >
                    <span className="relative z-10">{link.name}</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-purple-500/10 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  </Link>
                ))}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
