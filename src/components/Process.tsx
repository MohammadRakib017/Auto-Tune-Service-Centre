import React from 'react';
import { 
  CalendarRange, 
  ClipboardCheck, 
  Wrench, 
  CheckCircle, 
  Key, 
  Sparkles,
  ChevronRight
} from 'lucide-react';

export default function Process() {
  const steps = [
    {
      step: '01',
      title: 'Schedule Appointment',
      icon: <CalendarRange className="w-6 h-6 text-red-500" />,
      description: 'Book online using our simplified wizard or dial directly to choose your preferred time block.'
    },
    {
      step: '02',
      title: 'Vehicle Inspection',
      icon: <ClipboardCheck className="w-6 h-6 text-red-500" />,
      description: 'Our mechanics use electronic test adapters to inspect the symptoms and diagnostic trouble codes.'
    },
    {
      step: '03',
      title: 'Expert Repair',
      icon: <Wrench className="w-6 h-6 text-red-500" />,
      description: 'Upon user approval of the quote, we complete precision repairs using high-grade components.'
    },
    {
      step: '04',
      title: 'Quality Check',
      icon: <CheckCircle className="w-6 h-6 text-red-500" />,
      description: 'We test drive and re-scan the system to guarantee safety parameters conform to regulations.'
    },
    {
      step: '05',
      title: 'Back on the Road',
      icon: <Key className="w-6 h-6 text-emerald-500" />,
      description: 'Pickup is frictionless. Pay securely, receive your full digital repair report, and drive safely.'
    }
  ];

  return (
    <section id="process" className="py-20 md:py-28 bg-zinc-950 text-white relative overflow-hidden">
      {/* Background circles */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-red-650/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 text-red-400 font-semibold text-sm uppercase tracking-wider bg-red-950/40 px-3.5 py-1 rounded-full border border-red-900/40">
            <Sparkles className="w-4 h-4 text-red-400" />
            <span>Frictionless 5-Step Customer Workflow</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-display tracking-tight text-white animate-fade-in">
            How Our Service Works
          </h2>
          <p className="text-neutral-300 text-md sm:text-lg font-light leading-relaxed">
            We values your time and trust. We keep you updated at every stage of your car’s service with clear, transparent communication.
          </p>
          <div className="h-1 w-20 bg-red-650 mx-auto rounded"></div>
        </div>

        {/* Process Flow Cards (Responsive Staggered List) */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 sm:gap-8 relative" id="process-timeline-container">
          
          {/* Timeline connecting line behind cards in md screen */}
          <div className="hidden md:block absolute top-[62px] left-[60px] right-[60px] h-0.5 bg-gradient-to-r from-red-600 via-zinc-800 to-emerald-500 z-0" />

          {steps.map((item, index) => (
            <div 
              key={item.step}
              className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl relative z-10 hover:border-zinc-700 transition-all duration-300 flex flex-col justify-between group"
              id={`process-step-card-${item.step}`}
            >
              <div className="space-y-4">
                
                {/* Step circle & Icon */}
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold font-display px-2.5 py-1 bg-zinc-800 text-zinc-400 group-hover:bg-red-950 group-hover:text-red-400 transition-all rounded-md">
                    Step {item.step}
                  </span>
                  {/* Stright Connector sign */}
                  {index < steps.length - 1 && (
                    <ChevronRight className="hidden md:block w-5 h-5 text-zinc-650 group-hover:text-red-500 transition-colors" />
                  )}
                </div>

                {/* Animated Icon box */}
                <div className="p-3 bg-zinc-800/80 rounded-xl w-fit group-hover:scale-110 transition-transform duration-300 border border-zinc-750">
                  {item.icon}
                </div>

                {/* Info Text */}
                <div className="space-y-2">
                  <h3 className="text-md sm:text-lg font-bold font-display text-white group-hover:text-red-500 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-zinc-400 text-xs sm:text-sm font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>

              </div>

              {/* Staggered bottom highlight banner */}
              <div className={`h-1.5 w-full rounded mt-6 ${index === 4 ? 'bg-emerald-500' : 'bg-red-600/30 group-hover:bg-red-600'} transition-all`} />

            </div>
          ))}

        </div>

        {/* Informative timing banner */}
        <div className="mt-12 text-center text-zinc-400 text-xs sm:text-sm">
          <span>Need a fast minor checkup (e.g. oil change or battery test)? </span>
          <a href="#contact" className="text-red-400 font-bold hover:underline">
            We accept walk-ins, subject to immediate bay availability.
          </a>
        </div>

      </div>
    </section>
  );
}
