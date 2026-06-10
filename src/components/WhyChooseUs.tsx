import React from 'react';
import { 
  Users, 
  HeartHandshake, 
  BadgeDollarSign, 
  Activity, 
  Timer, 
  Award, 
  Sparkles, 
  MapPin,
  Heart
} from 'lucide-react';

export default function WhyChooseUs() {
  const highlights = [
    {
      id: 1,
      title: 'Experienced Technicians',
      description: 'Fully certified, licensed mechanics with a collective experience spanning over 40 years across diverse imports & domestic platforms.',
      icon: <Users className="w-6 h-6 text-red-500" />,
      tag: 'Certified'
    },
    {
      id: 2,
      title: 'Honest Recommendations',
      description: 'We believe strictly in transparency. We document and show you exactly what requires adjustments without creating high-pressure upsells.',
      icon: <HeartHandshake className="w-6 h-6 text-red-500" />,
      tag: 'Built on Trust'
    },
    {
      id: 3,
      title: 'Competitive Academic Pricing',
      description: 'Professional-tier maintenance shouldn’t cost dealers budgets. Our flat-rate quotes offer top quality parts at clear, fair prices.',
      icon: <BadgeDollarSign className="w-6 h-6 text-red-500" />,
      tag: 'Best Valued'
    },
    {
      id: 4,
      title: 'Modern Diagnostic Systems',
      description: 'Equipped with the newest ECU vehicle diagnostic scan computer modules to accurately code system bugs on modern vehicles.',
      icon: <Activity className="w-6 h-6 text-red-500" />,
      tag: 'High-Tech'
    },
    {
      id: 5,
      title: 'Fast & Reliable Turnarounds',
      description: 'Your schedule matters. We optimize shop bay allocations, stocking common components to restore road-readiness swiftly.',
      icon: <Timer className="w-6 h-6 text-red-500" />,
      tag: 'Rapid Service'
    },
    {
      id: 6,
      title: 'Customer Satisfaction Focused',
      description: 'Hundreds of online positive community testimonials show our devotion to friendly communication and reliable post-repair client assistance.',
      icon: <Heart className="w-6 h-6 text-red-500" />,
      tag: '5-Star Rated'
    },
    {
      id: 7,
      title: 'Quality Parts & Repairs',
      description: 'Using strictly premium replacement components and lubricants that meet or exceed original equipment manufacturer warranties.',
      icon: <Award className="w-6 h-6 text-red-500" />,
      tag: 'Premium'
    },
    {
      id: 8,
      title: 'Local Niagara Falls Business',
      description: 'A dedicated family owned and operated workshop. Proudly keeping Niagara commuters, commercial fleets, and residents moving safely.',
      icon: <MapPin className="w-6 h-6 text-red-500" />,
      tag: 'Niagara Native'
    }
  ];

  return (
    <section id="why-choose-us" className="py-20 md:py-28 bg-[#1a1a1a] relative border-b border-zinc-900">
      {/* Decorative gradient elements */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-red-950/20 rounded-full blur-[120px] pointer-events-none opacity-40"></div>
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-zinc-950/20 rounded-full blur-[120px] pointer-events-none opacity-40"></div>
 
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 text-red-400 font-semibold text-sm uppercase tracking-wider bg-red-950/40 px-3.5 py-1 rounded-full border border-red-900/40">
            <Sparkles className="w-4 h-4 text-red-500" />
            <span>Niagara’s Trusted Mechanic Choice</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-display tracking-tight text-white">
            Why Vehicle Owners Choose Us
          </h2>
          <p className="text-zinc-350 text-md sm:text-lg font-light leading-relaxed">
            Auto Tune Service Centre is committed to delivering honest, durable workmanship. We leverage modern machinery to keep your vehicle safe on the road.
          </p>
          <div className="h-1 w-20 bg-red-650 mx-auto rounded"></div>
        </div>
 
        {/* Feature Grid with hover animations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8" id="why-choose-us-grid">
          {highlights.map((item) => (
            <div 
              key={item.id}
              className="bg-zinc-900/50 border border-zinc-800/80 hover:bg-zinc-950 hover:border-zinc-700 p-6 rounded-2xl transition-all duration-300 group flex flex-col justify-between shadow-xl"
              id={`why-choose-us-element-${item.id}`}
            >
              <div className="space-y-4">
                
                {/* Icon Box */}
                <div className="flex items-center justify-between">
                  <div className="p-3 bg-red-950/50 text-red-500 rounded-xl group-hover:bg-red-600 group-hover:text-white transition-colors border border-red-900/30">
                    {item.icon}
                  </div>
                  <span className="text-[10px] font-bold tracking-wider uppercase bg-zinc-950 border border-zinc-800 text-zinc-400 py-1 px-2.5 rounded-full group-hover:bg-zinc-900 group-hover:border-zinc-700 group-hover:text-red-400 transition-colors">
                    {item.tag}
                  </span>
                </div>
 
                {/* Info and Narrative */}
                <div className="space-y-2">
                  <h3 className="text-lg font-bold font-display group-hover:text-white text-white">
                    {item.title}
                  </h3>
                  <p className="text-zinc-400 group-hover:text-zinc-300 text-sm leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
 
              </div>
 
              {/* Small aesthetic dash indicator */}
              <div className="h-0.5 w-6 bg-red-600 group-hover:w-12 transition-all mt-4"></div>
 
            </div>
          ))}
        </div>
 
        {/* Big visual banner inside Why Choose Us detailing Road Safety guarantee */}
        <div className="mt-16 bg-gradient-to-br from-zinc-900 to-zinc-950 p-8 sm:p-12 rounded-3xl border border-zinc-850 shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="absolute inset-0 z-0">
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-red-650/10 rounded-full blur-[80px]" />
          </div>
          
          <div className="space-y-4 max-w-2xl text-center lg:text-left relative z-10">
            <h4 className="text-red-500 font-bold uppercase text-xs tracking-widest">Niagara Commuter Assurance</h4>
            <h3 className="text-2xl sm:text-3xl font-bold font-display text-white">Drive with absolute confidence in any season</h3>
            <p className="text-zinc-400 text-sm font-light leading-relaxed">
              From harsh Niagara humid summer commutes to heavy frozen Ontario winter storms, our multi-point safety testing checklist guards your battery starting status, tire traction alignment, and brake pads responsiveness.
            </p>
          </div>
 
          <div className="relative z-10 shrink-0">
            <a 
              href="mailto:autotuneniagara@gmail.com" 
              className="inline-flex items-center space-x-2 bg-white text-zinc-950 font-bold px-6 py-3.5 rounded-xl text-sm hover:bg-neutral-100 transition-colors cursor-pointer shadow-lg"
            >
              <span>Email: autotuneniagara@gmail.com</span>
            </a>
          </div>
        </div>
 
      </div>
    </section>
  );
}
