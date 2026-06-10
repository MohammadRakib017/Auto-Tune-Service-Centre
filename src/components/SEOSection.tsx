import React, { useState } from 'react';
import { MapPin, Search, Sparkles, Navigation, Link, Check, AlertTriangle } from 'lucide-react';

export default function SEOSection() {
  const [activeSymptom, setActiveSymptom] = useState<string | null>(null);

  const keywords = [
    'Auto Repair Niagara Falls',
    'Mechanic Niagara Falls',
    'Brake Repair Niagara Falls',
    'Oil Change Niagara Falls',
    'Wheel Alignment Niagara Falls',
    'Engine Diagnostics Niagara Falls',
    'Tire Service Niagara Falls',
    'Transmission Repair Niagara Falls'
  ];

  const symptomChecklist = [
    {
      symptom: 'Squealing or scraping noise when braking',
      remedy: 'Requires urgent Brake Pads or Rotors calibration',
      keyword: 'Brake Repair Niagara Falls',
      icon: <AlertTriangle className="w-4 h-4 text-amber-500" />
    },
    {
      symptom: 'Vehicle pulls to one side on flat roads',
      remedy: 'Requires Laser Alignment & steer leveling',
      keyword: 'Wheel Alignment Niagara Falls',
      icon: <AlertTriangle className="w-4 h-4 text-amber-500" />
    },
    {
      symptom: 'Thick black exhaust emissions or stalling',
      remedy: 'Requires fuel system flush or ECU diagnostic check',
      keyword: 'Engine Diagnostics Niagara Falls',
      icon: <AlertTriangle className="w-4 h-4 text-amber-500" />
    },
    {
      symptom: 'Slipping transmission gears or delayed pick-up',
      remedy: 'Requires immediate hydraulic clutch inspect or fluid flush',
      keyword: 'Transmission Repair Niagara Falls',
      icon: <AlertTriangle className="w-4 h-4 text-amber-500" />
    }
  ];

  const nearLocations = [
    'Clifton Hill',
    'Chippawa',
    'Stamford',
    'Drummondville',
    'St. Davids',
    'Port Robinson',
    'Thorold',
    'Lundy\'s Lane'
  ];

  return (
    <section className="py-16 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Local Geo Narrative */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="flex items-center space-x-2 text-red-500 font-bold text-xs uppercase tracking-widest">
              <MapPin className="w-4 h-4 text-red-500" />
              <span>Ontario Local Service Hub</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-white leading-tight">
              Auto Repair Services in Niagara Falls, ON
            </h2>

            <p className="text-zinc-300 text-sm sm:text-base font-light leading-relaxed">
              Serving Niagara Falls and surrounding communities with professional automotive repair, maintenance, diagnostics, brake services, oil changes, wheel alignments, transmission repairs, and more.
            </p>

            <div className="text-zinc-405 text-xs sm:text-sm leading-relaxed space-y-3">
              <p>
                At Auto Tune Service Centre, our central garage on <strong>Cropp St</strong> makes us easily accessible for commuters traveling along Queen Elizabeth Way (QEW), Lundy's Lane, or Portage Road. We accommodate domestic builds like Ford or GM, alongside precise engineering on European luxury vehicles like BMW, Mercedes, and Audi.
              </p>
              <p>
                Whether you hear a faint brake squeal, see a glowing check engine light, or require routine seasonal tire changes, our facility is engineered to deliver immediate results.
              </p>
            </div>

            {/* Keyword tag badges Cloud */}
            <div className="space-y-3">
              <span className="text-zinc-200 text-xs font-bold uppercase tracking-wider block">Local Services Index:</span>
              <div className="flex flex-wrap gap-2" id="seo-keyword-cloud">
                {keywords.map((kw, idx) => (
                  <span 
                    key={idx}
                    className="text-xs font-semibold bg-zinc-900 border border-zinc-800 text-zinc-300 py-1.5 px-3 rounded-lg hover:border-red-500 hover:text-white hover:bg-zinc-850 transition-colors cursor-default"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>

            {/* Surrounding community tag list */}
            <div className="pt-4 border-t border-zinc-850">
              <span className="text-zinc-400 text-xs font-semibold block mb-2">We frequently support neighborhoods around:</span>
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                {nearLocations.map((loc, idx) => (
                  <span key={idx} className="text-xs text-zinc-300 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
                    <span>{loc}</span>
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Symptom Symptom Checker Widget */}
          <div className="lg:col-span-5">
            <div className="bg-[#1a1a1a] border border-zinc-850 p-6 rounded-2xl shadow-2xl space-y-5">
              
              <div className="border-b border-zinc-805 pb-3 flex items-center justify-between">
                <div>
                  <h3 className="text-md font-bold text-white font-display">Diagnostic Symptoms Estimator</h3>
                  <p className="text-[11px] text-zinc-450">Unsure what’s wrong? Click a symptom below:</p>
                </div>
                <span className="text-red-400 bg-red-950/40 border border-red-900/30 text-[10px] uppercase font-bold py-1 px-2.5 rounded">Quick Guide</span>
              </div>

              <div className="space-y-2.5" id="symptom-checker-list">
                {symptomChecklist.map((item, idx) => (
                  <div 
                    key={idx}
                    onClick={() => setActiveSymptom(activeSymptom === item.symptom ? null : item.symptom)}
                    className={`p-3 rounded-xl border transition-all duration-300 cursor-pointer ${
                      activeSymptom === item.symptom 
                        ? 'border-red-550 bg-red-950/20 shadow-md' 
                        : 'border-zinc-800/80 hover:border-zinc-755 bg-zinc-900/50'
                    }`}
                  >
                    <div className="flex items-center space-x-2 justify-between">
                      <div className="flex items-center space-x-2 text-xs font-medium text-white">
                        {item.icon}
                        <span>{item.symptom}</span>
                      </div>
                      <span className="text-[10px] text-red-400 shrink-0 font-bold">
                        {activeSymptom === item.symptom ? 'Close' : 'Check'}
                      </span>
                    </div>

                    {activeSymptom === item.symptom && (
                      <div className="mt-3 pt-3 border-t border-zinc-800 text-xs space-y-2 animate-in fade-in duration-200 text-left">
                        <p className="text-zinc-300">
                          <strong>Recommended Remedy:</strong> {item.remedy}
                        </p>
                        <div className="flex items-center justify-between text-[11px] font-bold text-white bg-zinc-950 border border-zinc-850 p-1.5 px-2 rounded-lg">
                          <span>Target Service:</span>
                          <span className="text-red-400">#{item.keyword}</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <p className="text-[11px] text-zinc-500 text-center italic mt-3">
                For a certified analysis, please schedule an in-shop multi-point scan.
              </p>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
