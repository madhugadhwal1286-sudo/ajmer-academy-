import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, GraduationCap, Phone, Mail, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Courses', path: '/courses' },
    { name: 'Results', path: '/results' },
    { name: 'Faculty', path: '/faculty' },
    { name: 'Admission', path: '/admission' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-xl' : 'bg-transparent'}`}>
      {/* Top Notification Bar - Narayana Style */}
      <div className={`bg-[#051e3e] text-white py-2 px-6 text-xs font-semibold select-none transition-all ${isScrolled ? 'hidden md:none' : 'hidden md:block'}`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6 text-white/90">
            <span className="flex items-center gap-1.5 hover:text-aca-yellow transition-colors">
              <Phone size={13} className="text-aca-yellow" />
              <a href="tel:+917891944439">+91 7891944439</a>
            </span>
            <span className="flex items-center gap-1.5 hover:text-aca-yellow transition-colors">
              <Mail size={13} className="text-aca-yellow" />
              <a href="mailto:panoramaajmer@gmail.com">panoramaajmer@gmail.com</a>
            </span>
          </div>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1 text-aca-yellow font-black uppercase tracking-wider animate-pulse">
              <Award size={13} />
              Admissions Open 2026-27 (IAS, RAS, SSC)
            </span>
            <span className="text-white/70">|</span>
            <span className="text-white/90">Savitri Chouraha, Ajmer</span>
          </div>
        </div>
      </div>

      <div className={`max-w-7xl mx-auto px-6 flex justify-between items-center transition-all duration-300 ${isScrolled ? 'py-3' : 'py-5'}`}>
        <Link to="/" className="flex items-center gap-3.5 group">
          <div className="bg-aca-blue p-2.5 rounded-2xl text-white group-hover:rotate-12 transition-all duration-500 shadow-md">
            <GraduationCap size={30} className="text-aca-yellow" />
          </div>
          <div className="flex flex-col">
            <span className={`text-2xl font-black tracking-tight leading-none ${isScrolled ? 'text-aca-blue' : 'text-aca-blue md:text-white'}`}>PANORAMA</span>
            <span className={`text-[10px] font-black tracking-[0.25em] uppercase mt-1 ${isScrolled ? 'text-aca-yellow' : 'text-aca-yellow md:text-aca-yellow'}`}>Coaching Institute</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className={`text-xs font-black uppercase tracking-widest transition-transform hover:scale-105 duration-300 ${
                location.pathname === link.path 
                ? (isScrolled ? 'text-aca-blue border-b-2 border-aca-blue' : 'text-aca-yellow border-b-2 border-aca-yellow') 
                : (isScrolled ? 'text-aca-dark hover:text-aca-blue' : 'text-aca-dark md:text-white md:hover:text-aca-yellow')
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/admission">
            <button className="bg-aca-yellow text-white px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest shadow-xl shadow-aca-yellow/20 hover:bg-aca-yellow/90 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300">
              Apply Now
            </button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden" onClick={() => setIsMenuOpen(true)}>
          <Menu size={32} className={isScrolled ? 'text-aca-blue' : 'text-aca-blue md:text-white'} />
        </button>
      </div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]" 
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed right-0 top-0 bottom-0 w-[80%] bg-aca-white z-[70] p-10 flex flex-col items-center justify-center gap-8"
            >
              <button 
                className="absolute top-8 right-8 text-aca-dark" 
                onClick={() => setIsMenuOpen(false)}
              >
                <X size={40} />
              </button>
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-black text-aca-dark uppercase tracking-widest hover:text-aca-blue"
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/admission" className="w-full">
                <button className="w-full bg-aca-blue text-white py-5 rounded-2xl text-xl font-black uppercase tracking-widest">
                  Admission 2026
                </button>
              </Link>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Footer = () => (
  <footer className="bg-aca-dark text-white pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 border-b border-white/10 pb-12 mb-10">
      <div className="col-span-1 md:col-span-1">
        <div className="flex items-center gap-2 mb-6">
          <GraduationCap className="text-aca-yellow" size={32} />
          <span className="text-2xl font-black text-white">PANORAMA COACHING</span>
        </div>
        <p className="text-white/60 leading-relaxed font-medium">
          The best coaching institute in Ajmer. Preparing students to excel in IAS, RAS, POLICE, SSC, TEACHER, and PATWARI exams.
        </p>
      </div>
      <div>
        <h4 className="text-lg font-bold mb-6 text-aca-yellow uppercase tracking-widest">Quick Links</h4>
        <ul className="space-y-4 text-white/70">
          <li><Link to="/courses" className="hover:text-white transition-colors">Courses</Link></li>
          <li><Link to="/results" className="hover:text-white transition-colors">Results</Link></li>
          <li><Link to="/faculty" className="hover:text-white transition-colors">Faculty</Link></li>
          <li><Link to="/admission" className="hover:text-white transition-colors">Admissions</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="text-lg font-bold mb-6 text-aca-yellow uppercase tracking-widest">Our Location</h4>
        <ul className="space-y-4 text-white/70">
          <li>Panorama Institute, Savitri Chouraha,</li>
          <li>near Jawahar Rangmanch, Suraj Vihar,</li>
          <li>Ajmer, Rajasthan 305001</li>
          <li className="font-bold text-aca-yellow">Ph: 7891944439</li>
        </ul>
      </div>
      <div>
        <h4 className="text-lg font-bold mb-6 text-aca-yellow uppercase tracking-widest">Newsletter</h4>
        <p className="text-white/60 mb-4 text-sm font-medium">Stay updated with revision schedules & batch timings.</p>
        <div className="flex gap-2">
          <input className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 flex-1 outline-none focus:border-aca-yellow transition-colors" placeholder="Email Address" />
          <button className="bg-aca-yellow text-aca-dark font-black px-4 rounded-lg">GO</button>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
      <p className="text-white/40 text-sm font-medium">© 2026 Panorama Coaching Institute. All rights reserved.</p>
      <div className="flex gap-6 text-sm font-bold text-white/40 uppercase tracking-widest">
        <a href="#" className="hover:text-white transition-colors">Privacy</a>
        <a href="#" className="hover:text-white transition-colors">Terms</a>
        <a href="#" className="hover:text-white transition-colors">Sitemap</a>
      </div>
    </div>
  </footer>
);
