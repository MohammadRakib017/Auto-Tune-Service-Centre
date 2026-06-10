import React, { useState, useEffect } from 'react';
import { Phone, Calendar, Menu, X, Facebook, ShieldCheck, MapPin } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: (serviceId?: string) => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Why Choose Us', href: '#why-choose-us' },
    { name: 'Process', href: '#process' },
    { name: 'Reviews', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      {/* Top Utility Ribbon */}
      <div className="bg-zinc-950 text-neutral-300 py-2 px-4 text-xs font-medium border-b border-zinc-800 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-red-500 animate-pulse" />
              <span>6815 Cropp St, Niagara Falls, ON</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>Open: Mon - Fri: 8:00 AM - 5:00 PM</span>
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <a 
              href="https://www.facebook.com/AutoTuneServiceCentre/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-red-500 transition-colors flex items-center gap-1"
              id="top-nav-facebook"
            >
              <Facebook className="w-3.5 h-3.5" />
              <span>Follow us</span>
            </a>
            <span className="text-zinc-650">|</span>
            <span className="flex items-center gap-1 text-white">
              <ShieldCheck className="w-3.5 h-3.5 text-red-500" />
              <span>Niagara's Trusted Workshop</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header 
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-zinc-950/95 backdrop-blur-md shadow-lg border-b border-zinc-800/80 py-3' 
            : 'bg-zinc-950 border-b border-zinc-900 py-4'
        }`}
        id="app-header"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <a href="#home" className="flex items-center space-x-3 group" id="nav-brand-logo">
              <div className="bg-red-600 text-white p-2 rounded-lg group-hover:bg-red-700 transition-all duration-300 shadow-md shadow-red-650/20 transform group-hover:rotate-6">
                {/* Custom modern visual design for auto shop: a stylized gear and car */}
                <svg className="w-6 h-6 stroke-2 fill-none stroke-current" viewBox="0 0 24 24">
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 1.44c-.3-.22-.39-.63-.22-1l1.39-2.78m0 0a2 2 0 1 0-3.58-1.79L9.72 5.02a6 6 0 0 0 1.2 5.2M4 22l6-6" />
                  <path d="M20 12a8 8 0 0 1-8 8" strokeDasharray="2 2" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-bold font-display tracking-tight text-white leading-none">
                  AUTO <span className="text-red-500">TUNE</span>
                </span>
                <span className="text-[10px] tracking-[0.25em] uppercase text-neutral-400 font-semibold font-display">
                  Service Centre
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1" id="nav-desktop-menu">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="px-3 py-2 text-sm font-medium text-neutral-300 hover:text-white hover:bg-zinc-900 rounded-md transition-all duration-200"
                  id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* CTA Elements */}
            <div className="hidden sm:flex items-center space-x-4" id="nav-desktop-actions">
              <a
                href="tel:+19053747822"
                className="flex items-center space-x-2 text-neutral-300 hover:text-red-500 font-semibold text-sm transition-colors duration-200 bg-zinc-900 border border-zinc-800 hover:border-red-950 px-3.5 py-2 rounded-lg"
                id="nav-call-phone"
              >
                <Phone className="w-4 h-4 text-red-500 animate-bounce" />
                <span>+1 (905) 374-7822</span>
              </a>
              <button
                onClick={() => onOpenBooking()}
                className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-semibold text-sm px-4 py-2 rounded-lg shadow-lg hover:shadow-red-500/10 transition-all duration-200 transform active:scale-95"
                id="nav-book-service"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Service</span>
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex items-center lg:hidden space-x-2">
              <a
                href="tel:+19053747822"
                className="sm:hidden bg-zinc-900 text-red-500 p-2.5 rounded-lg border border-zinc-850"
                aria-label="Call Support"
              >
                <Phone className="w-5 h-5" />
              </a>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="bg-zinc-900 hover:bg-zinc-850 text-neutral-300 hover:text-white p-2.5 rounded-lg border border-zinc-850 focus:outline-none"
                aria-label="Toggle navigation menu"
                id="nav-hamburger-toggle"
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isOpen && (
          <div className="lg:hidden bg-zinc-950 border-t border-zinc-900 shadow-2xl px-4 pt-3 pb-6 space-y-3 absolute top-full left-0 w-full animate-in fade-in slide-in-from-top-3 duration-200" id="nav-mobile-drawer">
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-3 text-base font-medium text-neutral-300 hover:text-white hover:bg-zinc-900 rounded-lg transition-colors border-l-2 border-transparent hover:border-red-600"
                >
                  {link.name}
                </a>
              ))}
            </div>
            
            <div className="pt-4 border-t border-zinc-900 flex flex-col space-y-3">
              <a
                href="tel:+19053747822"
                className="flex items-center justify-center space-x-2 text-white bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 font-semibold px-4 py-3 rounded-lg text-base"
                id="mobile-nav-call"
              >
                <Phone className="w-4.5 h-4.5 text-red-500" />
                <span>Call +1 (905) 374-7822</span>
              </a>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenBooking();
                }}
                className="flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 active:bg-red-855 text-white font-semibold px-4 py-3 rounded-lg text-base shadow-xl"
                id="mobile-nav-book"
              >
                <Calendar className="w-4.5 h-4.5" />
                <span>Book Service Now</span>
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
