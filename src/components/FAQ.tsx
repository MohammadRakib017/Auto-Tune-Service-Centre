import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Sparkles } from 'lucide-react';
import { FAQItem } from '../types';

export default function FAQ() {
  const [openFAQId, setOpenFAQId] = useState<string | null>(null);

  const faqs: FAQItem[] = [
    {
      id: '1',
      question: 'How often should I change my oil?',
      answer: 'For conventional motor oil, we suggest changes every 5,000 km or 3 months. If using fluid synthetic motor oil, typical intervals range from 8,000 to 12,000 km, or every 6 months. Frequent city commuting or high-load trailering under heavy winter weather can degrade lubricants faster. Refer to your vehicle’s user manual, or let our mechanics provide a tailored rotation schedule.',
      category: 'maintenance'
    },
    {
      id: '2',
      question: 'Do you perform brake inspections?',
      answer: 'Yes! We conduct thorough, multi-point brake safety inspections. This involves checking brake pad thickness, testing brake rotors for warping or high-friction hotspots, inspecting hydraulic brake lines, calibrating pistons and calibers, and testing brake fluid boiling/moisture values. We recommend brake inspections twice annually (e.g., during seasonal winter/summer tire swaps) or immediately if you experience squealing, grinding, or a soft brake pedal.',
      category: 'services'
    },
    {
      id: '3',
      question: 'Can you diagnose engine warning lights?',
      answer: 'Absolutely. Our shop is equipped with modern diagnostic diagnostic scans. When your "Check Engine" indicator lights up, our equipment plugs directly into your car’s OBD-II port to retrieve stored diagnostic trouble codes (DTCs). Our certified mechanics then test and isolate the specific sensors or engine components triggering the error, giving you an exact, verified remedy instead of guesswork.',
      category: 'services'
    },
    {
      id: '4',
      question: 'Do you service all vehicle makes and models?',
      answer: 'Yes, we are a full-range service workshop. Auto Tune technicians are certified to repair, inspect, and service domestic motorcars (Ford, Chevrolet, GMC, Chrysler, Dodge) as well as premium imported vehicles (Toyota, Honda, Subaru, Nissan, Mazda, BMW, Mercedes-Benz, Audi, Volkswagen, Hyundai, Kia, and more). We also provide fleet maintenance services for local businesses and courier fleets.',
      category: 'general'
    },
    {
      id: '5',
      question: 'How long does a wheel alignment take?',
      answer: 'A professional 4-wheel alignment typical takes 45 to 60 minutes. This includes initial laser-scanned measurement steps of camber, toe, and caster angles, wheel-level adaptations, mechanical adjustment steps, and a complimentary safety road test to confirm the steering wheel sits completely centered and track-true.',
      category: 'maintenance'
    },
    {
      id: '6',
      question: 'Do I need an appointment?',
      answer: 'Appointments are highly recommended to secure a dedicated garage bay and minimize your waiting time. However, for minor urgent issues—such as safety battery replacements, puncture fixes, or sudden warning lights—we accept walk-ins and do our best to triage your car immediately.',
      category: 'general'
    }
  ];

  const toggleFAQ = (id: string) => {
    setOpenFAQId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-[#111111] border-t border-zinc-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 text-red-400 font-semibold text-sm uppercase tracking-wider bg-red-955/35 px-3.5 py-1 rounded-full border border-red-900/30">
            <HelpCircle className="w-4 h-4 text-red-500" />
            <span>Got Questions? We Have Answers</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-display tracking-tight text-white animate-fade-in">
            Frequently Asked Questions
          </h2>
          <p className="text-zinc-350 text-md font-sans font-light leading-relaxed">
            Everything you need to know about our automotive repair, scheduling, products, and mechanics in Niagara Falls.
          </p>
          <div className="h-1 w-20 bg-red-605 mx-auto rounded"></div>
        </div>

        {/* Accordion List wrapper */}
        <div className="space-y-4" id="faq-accordions-group">
          {faqs.map((faq) => {
            const isOpen = openFAQId === faq.id;
            return (
              <div 
                key={faq.id}
                className={`bg-zinc-900/50 border rounded-2xl transition duration-350 hover:border-zinc-700 overflow-hidden ${
                  isOpen ? 'border-red-550 shadow-md ring-1 ring-red-950/40' : 'border-zinc-800/80 shadow-sm'
                }`}
                id={`faq-item-container-${faq.id}`}
              >
                {/* Trigger Row */}
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-md sm:text-lg font-bold font-display text-white pr-4 hover:text-red-400 transition-colors">
                    {faq.question}
                  </span>
                  <div className={`p-2 rounded-lg bg-zinc-950 text-zinc-400 hover:text-red-400 hover:bg-zinc-805 transition-all ${isOpen ? 'rotate-180 bg-red-955/40 text-red-400' : ''}`}>
                    <ChevronDown className="w-4.5 h-4.5 transition-transform" />
                  </div>
                </button>

                {/* Collapsible content */}
                {isOpen && (
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-zinc-300 text-sm leading-relaxed border-t border-zinc-800/80 font-sans font-light animate-in fade-in duration-200">
                    <p>{faq.answer}</p>
                    
                    {/* Tiny visual categories pill */}
                    <div className="mt-4 flex gap-2 items-center">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-500">Class:</span>
                      <span className="text-[10px] uppercase font-bold tracking-wider text-red-400 bg-red-955/35 px-2 py-0.5 rounded border border-red-900/30">
                        {faq.category}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Live Support Accent Banner */}
        <div className="mt-12 bg-zinc-950 text-white rounded-2xl p-6 text-center space-y-4 border border-zinc-850">
          <p className="text-zinc-350 text-sm font-light">Have a question that is not answered here?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="tel:+19053747822" 
              className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl transition shadow shadow-red-650/10 cursor-pointer"
            >
              Call Mechanic: (905) 374-7822
            </a>
            <a 
              href="mailto:autotuneniagara@gmail.com" 
              className="px-5 py-2.5 bg-zinc-900 border border-zinc-800 hover:border-zinc-750 text-white text-xs font-bold rounded-xl transition cursor-pointer"
            >
              Email autotuneniagara@gmail.com
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
