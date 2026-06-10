import React from 'react';
import { Shield, Wrench, Sparkles, MapPin, CheckCircle2 } from 'lucide-react';

export default function About() {
  const values = [
    {
      title: 'Domestic & Imported Support',
      desc: 'Expert mechanical expertise spanning American, European, and Asian vehicular makes.'
    },
    {
      title: 'Accurate Diagnostics',
      desc: 'Advanced telemetry sensors to identify electrical, mechanical, or transmission faults.'
    },
    {
      title: 'Safety-First Commitment',
      desc: 'Strict inspection sequences validating break systems and alignment profiles before dispatch.'
    }
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-[#1a1a1a] overflow-hidden border-y border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Premium Interactive Imagery */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -left-10 -bottom-10 w-72 h-72 bg-red-950/10 rounded-full blur-[100px] pointer-events-none opacity-40"></div>
            
            {/* Main Visual Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-zinc-900 transform transition-transform hover:scale-[1.01] duration-300">
              <img 
                src="https://images.unsplash.com/photo-1517524206127-48bbd363f3d7?auto=format&fit=crop&w=800&q=80" 
                alt="Expert mechanic reviewing internal engine telemetry under the hood" 
                className="w-full h-[450px] object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent"></div>
              
              {/* Overlay Interactive Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-zinc-950/90 border border-zinc-800 p-5 rounded-xl backdrop-blur-md">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-red-650 text-white rounded-lg">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">Certified Local Mechanics</p>
                    <p className="text-zinc-400 text-xs">Keeping Niagara residents moving safely.</p>
                  </div>
                </div>
              </div>
            </div>
 
            {/* floating overlay badges */}
            <div className="absolute -top-6 -right-6 bg-red-600 text-white p-4 rounded-2xl shadow-xl hidden sm:block transform rotate-3">
              <p className="text-2xl font-bold font-display">100%</p>
              <p className="text-[10px] uppercase font-bold tracking-widest text-red-150">Guaranteed</p>
            </div>
          </div>
 
          {/* Right Column: Narrative Trust & Text */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-red-500 font-semibold text-sm uppercase tracking-wider">
                <Wrench className="w-4 h-4 animate-spin-slow" />
                <span>About Auto Tune Service Centre</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-white">
                Your Local Automotive Experts
              </h2>
              <div className="h-1 w-16 bg-red-600 rounded"></div>
            </div>
 
            <div className="space-y-6 text-zinc-300 text-base md:text-lg leading-relaxed font-light">
              <p>
                Auto Tune Service Centre provides reliable, premium automotive repair and maintenance services for domestic and imported vehicles. Our experienced team is committed to delivering honest workmanship, accurate diagnostics, and dependable repairs that keep your vehicle running safely and efficiently.
              </p>
              <p className="text-zinc-400 text-sm">
                For decades, we have been the gold standard auto workshop in the Niagara district. We place clear communication and mutual trust at the head of every client conversation. Rather than proposing generic upsells, our technicians focus strictly on items requiring urgent remediation, paired with cost-effective service schedules.
              </p>
            </div>
 
            {/* Core Values / Service Checkpoints */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-zinc-800">
              <div className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-zinc-100">Imports & Domestics</h4>
                  <p className="text-xs text-zinc-400">Engines, brakes, and electrical systems for all major automotive brands.</p>
                </div>
              </div>
 
              <div className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-zinc-100">Honest Workmanship</h4>
                  <p className="text-xs text-zinc-400">Every quote is guaranteed. Transparent breakdowns before work begins.</p>
                </div>
              </div>
 
              <div className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-zinc-100">State-Of-The-Art Tech</h4>
                  <p className="text-xs text-zinc-400">High-end computerized multi-point scanner relays diagnostic codes.</p>
                </div>
              </div>
 
              <div className="flex items-start space-x-2.5">
                <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-zinc-100">Niagara Native Business</h4>
                  <p className="text-xs text-zinc-400">Proudly keeping Canadian families secure on Winter & Summer roadways.</p>
                </div>
              </div>
            </div>
 
            {/* Accent Highlight Banner */}
            <div className="bg-zinc-900 border-l-4 border-red-600 p-5 rounded-r-xl border border-y-zinc-850 border-r-zinc-850">
              <p className="text-sm italic text-zinc-300">
                "We operate on one fundamental driver: your safety. When we inspect your car, we inspect it as if our own families were driving it."
              </p>
              <p className="text-xs font-bold text-white mt-2 uppercase tracking-wider">— Auto Tune Shop Foreman</p>
            </div>
 
          </div>
 
        </div>
      </div>
    </section>
  );
}
