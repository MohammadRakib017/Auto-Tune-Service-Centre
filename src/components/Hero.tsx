import React from 'react';
import { Calendar, Phone, ShieldCheck, Banknote, Clock, Award } from 'lucide-react';

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section 
      id="home" 
      className="relative bg-zinc-950 text-white overflow-hidden min-h-[90vh] flex items-center pt-8 pb-16 md:py-24"
    >
      {/* Background Graphic overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=1920&q=80" 
          alt="Premium Automotive Service Centre Garage" 
          className="w-full h-full object-cover object-center opacity-25 filter brightness-50"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/90 to-transparent"></div>
        {/* Decorative red glowing accent lights */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-red-650/15 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-red-750/10 rounded-full blur-[100px] pointer-events-none"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content Area */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Trust Badge */}
            <div className="inline-flex items-center space-x-2 bg-red-950/40 border border-red-900/60 text-red-400 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping"></span>
              <span>Serving Niagara Falls & Surrounding Areas</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display leading-[1.1] tracking-tight text-white">
                Trusted Auto Repair & <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600">
                  Maintenance Services
                </span> <br />
                 in Niagara Falls
              </h1>
              <p className="text-neutral-300 text-lg md:text-xl max-w-2xl font-light leading-relaxed">
                Professional automotive repair, diagnostics, maintenance, and vehicle care services delivered by experienced, certified technicians. Keep your vehicle safe and reliable.
              </p>
            </div>

            {/* Main Action CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onOpenBooking}
                className="flex items-center justify-center space-x-2.5 bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-bold px-8 py-4 rounded-xl text-md transition-all duration-300 shadow-xl shadow-red-600/20 transform hover:-translate-y-0.5 active:translate-y-0"
                id="hero-primary-cta"
              >
                <Calendar className="w-5 h-5 text-red-100" />
                <span>Book Service Now</span>
              </button>
              
              <a
                href="tel:+19053747822"
                className="flex items-center justify-center space-x-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-white font-bold px-8 py-4 rounded-xl text-md transition-all duration-300 transform hover:-translate-y-0.5"
                id="hero-secondary-cta"
              >
                <Phone className="w-5 h-5 text-red-500" />
                <span>Call Now: (905) 374-7822</span>
              </a>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-zinc-900">
              <div>
                <p className="text-2xl md:text-3xl font-bold font-display text-white">100%</p>
                <p className="text-zinc-400 text-xs uppercase tracking-wider font-semibold mt-0.5">Satisfaction</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold font-display text-white">40+</p>
                <p className="text-zinc-400 text-xs uppercase tracking-wider font-semibold mt-0.5">Years Combined Exp</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold font-display text-white">15+</p>
                <p className="text-zinc-400 text-xs uppercase tracking-wider font-semibold mt-0.5">Service Categories</p>
              </div>
              <div>
                <p className="text-2xl md:text-3xl font-bold font-display text-white">Local</p>
                <p className="text-zinc-400 text-xs uppercase tracking-wider font-semibold mt-0.5">Owned & Operated</p>
              </div>
            </div>

          </div>

          {/* Right Cards Component: Hero Features Grid & Media */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            {/* Visual Backplate */}
            <div className="absolute inset-0 bg-red-600/5 rounded-3xl transform rotate-3 scale-102"></div>
            
            {/* Real Automotive Features Showcase Wrapper */}
            <div className="relative bg-zinc-900/90 border border-zinc-800 p-8 rounded-2xl shadow-2xl backdrop-blur-sm space-y-6">
              <h3 className="text-xl font-bold font-display tracking-tight border-b border-zinc-800 pb-4 text-white flex items-center justify-between">
                <span>Workshop Guarantees</span>
                <span className="text-red-500 text-xs px-2.5 py-1 bg-red-950/50 border border-red-900 rounded-md font-semibold">AUTO TUNE</span>
              </h3>
              
              <div className="space-y-4">
                
                {/* Feature 1 */}
                <div className="flex items-start space-x-3.5 p-3 rounded-xl hover:bg-zinc-850/50 transition-colors">
                  <div className="p-2.5 bg-red-950/80 text-red-500 rounded-lg border border-red-900/40">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-md font-semibold text-white">Certified Technicians</h4>
                    <p className="text-zinc-400 text-xs mt-0.5">Highly trained, licensed mechanics managing imported & domestic builds.</p>
                  </div>
                </div>

                {/* Feature 2 */}
                <div className="flex items-start space-x-3.5 p-3 rounded-xl hover:bg-zinc-850/50 transition-colors">
                  <div className="p-2.5 bg-red-950/80 text-red-500 rounded-lg border border-red-900/40">
                    <Banknote className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-md font-semibold text-white">Honest Pricing</h4>
                    <p className="text-zinc-400 text-xs mt-0.5">No hidden charges or surprise modifications. We quote first, repair second.</p>
                  </div>
                </div>

                {/* Feature 3 */}
                <div className="flex items-start space-x-3.5 p-3 rounded-xl hover:bg-zinc-850/50 transition-colors">
                  <div className="p-2.5 bg-red-950/80 text-red-500 rounded-lg border border-red-900/40">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-md font-semibold text-white">Fast Turnaround</h4>
                    <p className="text-zinc-400 text-xs mt-0.5">Get diagnostics and quick same-day services for routine inspections.</p>
                  </div>
                </div>

                {/* Feature 4 */}
                <div className="flex items-start space-x-3.5 p-3 rounded-xl hover:bg-zinc-850/50 transition-colors">
                  <div className="p-2.5 bg-red-950/80 text-red-500 rounded-lg border border-red-900/40">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-md font-semibold text-white">Quality Parts & Service</h4>
                    <p className="text-zinc-400 text-xs mt-0.5">Using high-tier components matching or exceeding OEM specs.</p>
                  </div>
                </div>

              </div>
              
              <div className="bg-red-950/30 border border-red-900/30 rounded-xl p-4 text-center">
                <span className="text-zinc-300 text-xs">Need emergency diagnostics or have unique queries?</span>
                <p className="text-red-400 font-bold text-sm mt-1 flex items-center justify-center gap-1">
                  <Phone className="w-4 h-4 animate-pulse" />
                  <span>Call +1 (905) 374-7822</span>
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
