import React, { useState } from 'react';
import { Facebook, MapPin, Phone, Mail, Wrench, ShieldCheck, Heart } from 'lucide-react';

export default function Footer() {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const year = new Date().getFullYear();

  const servicesLinks = [
    { name: 'General Repair', href: '#services' },
    { name: 'Oil & Filter Change', href: '#services' },
    { name: 'Brake Inspections', href: '#services' },
    { name: 'Engine Diagnostics', href: '#services' },
    { name: 'Wheel Alignments', href: '#services' },
    { name: 'Transmission Repair', href: '#services' }
  ];

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Experts', href: '#about' },
    { name: 'Services list', href: '#services' },
    { name: 'Why Choose Us', href: '#why-choose-us' },
    { name: 'Our Process', href: '#process' },
    { name: 'Customer FAQ', href: '#faq' },
    { name: 'Contact & Map', href: '#contact' }
  ];

  return (
    <>
      <footer className="bg-zinc-950 text-neutral-300 pt-16 pb-8 border-t border-zinc-900" id="app-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand details column */}
          <div className="space-y-4 text-left">
            <a href="#home" className="flex items-center space-x-3 group" id="footer-logo">
              <div className="bg-red-600 text-white p-2 rounded-lg group-hover:bg-red-700 transition">
                <svg className="w-5 h-5 stroke-2 fill-none stroke-current" viewBox="0 0 24 24">
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 1.44c-.3-.22-.39-.63-.22-1l1.39-2.78m0 0a2 2 0 1 0-3.58-1.79L9.72 5.02a6 6 0 0 0 1.2 5.2M4 22l6-6" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold font-display tracking-tight text-white leading-none">
                  AUTO <span className="text-red-500">TUNE</span>
                </span>
                <span className="text-[9px] tracking-[0.2em] uppercase text-neutral-400 font-bold font-display">
                  Service Centre
                </span>
              </div>
            </a>
            
            <p className="text-xs text-neutral-400 leading-relaxed font-light">
              Providing premium automotive diagnostics, maintenance, and mechanical repairs for imported and domestic vehicles in Niagara Falls, Ontario since inception. Our driver is your highway safety.
            </p>

            <div className="pt-2 flex items-center space-x-3 text-xs text-white">
              <ShieldCheck className="w-4 h-4 text-red-500" />
              <span className="font-semibold uppercase tracking-wider">Licensed Workshop ON</span>
            </div>
          </div>

          {/* Quick links columns */}
          <div className="text-left">
            <h4 className="text-white font-bold font-display tracking-wide uppercase text-xs mb-4 border-b border-zinc-900 pb-2">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a 
                    href={link.href} 
                    className="hover:text-red-400 transition-colors block py-0.5"
                  >
                    — {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Quick list Column */}
          <div className="text-left">
            <h4 className="text-white font-bold font-display tracking-wide uppercase text-xs mb-4 border-b border-zinc-900 pb-2">
              Our Key Services
            </h4>
            <ul className="space-y-2 text-xs">
              {servicesLinks.map((srv, idx) => (
                <li key={idx}>
                  <a 
                    href={srv.href} 
                    className="hover:text-red-400 transition-colors block py-0.5"
                  >
                    ✓ {srv.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details footer column */}
          <div className="space-y-4 text-left text-xs">
            <h4 className="text-white font-bold font-display tracking-wide uppercase text-xs border-b border-zinc-900 pb-2">
              Contact & Location
            </h4>
            
            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <span className="text-neutral-400">
                  6815 Cropp St, Niagara Falls, ON L2E 7E4, Canada
                </span>
              </div>

              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-red-500 shrink-0" />
                <a href="tel:+19053747822" className="text-white font-bold hover:underline">
                  +1 (905) 374-7822
                </a>
              </div>

              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-red-500 shrink-0" />
                <a href="mailto:autotuneniagara@gmail.com" className="text-neutral-400 hover:text-white hover:underline">
                  autotuneniagara@gmail.com
                </a>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <Facebook className="w-4 h-4 text-blue-500 shrink-0" />
                <a 
                  href="https://www.facebook.com/AutoTuneServiceCentre/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-white text-blue-400 font-bold hover:underline"
                >
                  Facebook Page
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Lower row details copyright and legal policy actions */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          
          <div className="flex items-center space-x-1">
            <span>© {year} <strong>Auto Tune Service Centre</strong>. All rights reserved.</span>
          </div>

          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setLegalModal('privacy')} 
              className="hover:text-red-500 hover:underline cursor-pointer transition-colors"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button 
              onClick={() => setLegalModal('terms')} 
              className="hover:text-red-500 hover:underline cursor-pointer transition-colors"
            >
              Terms of Service
            </button>
          </div>

          <p className="flex items-center gap-1.5 text-[10px]">
            <span>Crafted with</span>
            <Heart className="w-3 h-3 text-red-500 fill-red-500 animate-pulse" />
            <span>for the Niagara Roadway Community</span>
          </p>

        </div>
      </footer>

      {/* Styled Interactive Legal Modals */}
      {legalModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" id="legal-modal">
          <div className="bg-zinc-900 border border-zinc-800 text-left text-neutral-300 max-w-lg w-full rounded-2xl p-6 space-y-4 shadow-2xl relative animate-in zoom-in duration-200">
            
            <h3 className="text-lg font-bold font-display text-white border-b border-zinc-800 pb-2">
              {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
            </h3>
            
            <div className="text-xs space-y-3 h-64 overflow-y-auto pr-2 custom-scrollbar text-neutral-400 font-light leading-relaxed">
              {legalModal === 'privacy' ? (
                <>
                  <p><strong>Last Updated: {year}-06-10</strong></p>
                  <p>At Auto Tune Service Centre, your privacy is paramount. This simulator policy describes how we secure your diagnostic details and scheduling schedules.</p>
                  <p><strong>1. Information We Collect:</strong> We collect details such as your name, cellular digits, email address, vehicle model build, year, and requested diagnostic symptoms solely to process appointment proposals.</p>
                  <p><strong>2. How We Use It:</strong> We utilize this info exclusively to validate repair availability, notify you of timing updates, and maintain premium customer care diaries. We never sell, lease, or distribute your email records to advertising firms.</p>
                  <p><strong>3. Storage and Cache:</strong> For convenience, scheduling inputs are held directly inside your local browser storage registry. You are free to wipe this custom cache at any time clicking cancellation prompts.</p>
                </>
              ) : (
                <>
                  <p><strong>Last Updated: {year}-06-10</strong></p>
                  <p>Welcome to the Auto Tune Service Centre service portal. By utilizing our scheduler, you agree to these transparent mechanics terms:</p>
                  <p><strong>1. Appointment Estimates:</strong> Scheduled times submitted via our online scheduler behave strictly as arrival proposals. Exact repair durations and immediate bay entry are contingent on mechanic availability and complex diagnostic inspections.</p>
                  <p><strong>2. Authorized Approvals:</strong> We will never initiate vehicle dismantling or component assemblies without verbal or digit-authorized quote confirmations.</p>
                  <p><strong>3. Diagnostic Fees:</strong> Electronic computerized ECU diagnostics may involve system testing fee schedules. Our team will detail these values upfront.</p>
                  <p><strong>4. Local Custom Rules:</strong> We comply with all Canadian automotive consumer protection acts providing structural warranty coverages on qualifying premium spare parts.</p>
                </>
              )}
            </div>

            <button
              onClick={() => setLegalModal(null)}
              className="w-full py-2 bg-red-650 hover:bg-red-700 text-white font-bold text-xs rounded-xl transition cursor-pointer"
            >
              Close Legal Notice
            </button>
          </div>
        </div>
      )}
    </>
  );
}
