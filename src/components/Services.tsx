import React, { useState, useMemo } from 'react';
import { 
  Wrench, 
  Droplet, 
  Disc, 
  Cpu, 
  Gauge, 
  Settings, 
  Ship, 
  Wind, 
  Zap, 
  Thermometer, 
  Compass, 
  Battery, 
  ShieldCheck, 
  Flame, 
  Layers,
  Search,
  Filter,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { ServiceItem } from '../types';

interface ServicesProps {
  onSelectServiceForBooking: (serviceId: string) => void;
}

export default function Services({ onSelectServiceForBooking }: ServicesProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const servicesList: ServiceItem[] = [
    {
      id: 'general-repair',
      title: 'General Auto Repair',
      description: 'Comprehensive steering, suspension, and overall mechanical repairs customized to restore performance.',
      icon: 'Wrench',
      category: 'repair',
      estimatedDuration: '1 - 4 Hours',
      startingPrice: 'From $85'
    },
    {
      id: 'oil-change',
      title: 'Oil Change & Filter Service',
      description: 'Premium synthetic or conventional fluid swaps matching OEM viscosity, alongside a complimentary multi-point check.',
      icon: 'Droplet',
      category: 'maintenance',
      estimatedDuration: '30 - 45 Mins',
      startingPrice: 'From $59'
    },
    {
      id: 'brake-repair',
      title: 'Brake Repair & Inspection',
      description: 'Precision pad replacement, rotor machining, caliper calibrations, and hydraulic fluid bleeding.',
      icon: 'Disc',
      category: 'repair',
      estimatedDuration: '1 - 2 Hours',
      startingPrice: 'From $149'
    },
    {
      id: 'engine-diagnostics',
      title: 'Engine Diagnostics',
      description: 'Computerized telemetry scanning of check engine codes with digital sensor reports and structural pinpoint checks.',
      icon: 'Cpu',
      category: 'diagnostics',
      estimatedDuration: '45 - 60 Mins',
      startingPrice: 'From $99'
    },
    {
      id: 'minor-engine',
      title: 'Minor Engine Repair',
      description: 'Spark plug replacment, belt/hose swaps, intake gasket service, and troubleshooting timing parameters.',
      icon: 'Settings',
      category: 'repair',
      estimatedDuration: '2 - 6 Hours',
      startingPrice: 'From $180'
    },
    {
      id: 'transmission',
      title: 'Transmission Service',
      description: 'Fluid flushes, clutch adaptations, pan filter swaps, and preventative diagnostics for smooth gear transitions.',
      icon: 'Gauge',
      category: 'specialty',
      estimatedDuration: '2 - 4 Hours',
      startingPrice: 'From $199'
    },
    {
      id: 'tire-wheel',
      title: 'Tire & Wheel Service',
      description: 'Seasonal tire swaps, puncture fixing, balancing, and tire health/treadwear scanning.',
      icon: 'Compass',
      category: 'maintenance',
      estimatedDuration: '30 - 60 Mins',
      startingPrice: 'From $40'
    },
    {
      id: 'alignment',
      title: 'Wheel Alignment',
      description: 'Laser-guided multi-angle chassis calibrations to ensure straight highway tracking and uniform tread wear.',
      icon: 'Compass',
      category: 'maintenance',
      estimatedDuration: '1 Hour',
      startingPrice: 'From $119'
    },
    {
      id: 'ac-repair',
      title: 'Air Conditioning (A/C) Repair',
      description: 'Leak detection, Freon recharges, compressor checks, and climate system filter replacements.',
      icon: 'Wind',
      category: 'repair',
      estimatedDuration: '1 - 2 Hours',
      startingPrice: 'From $89'
    },
    {
      id: 'electrical',
      title: 'Electrical System Repair',
      description: 'Resolving dead circuits, shorted starter relays, alternators, locks, and complex dashboard node failures.',
      icon: 'Zap',
      category: 'diagnostics',
      estimatedDuration: '1 - 3 Hours',
      startingPrice: 'From $110'
    },
    {
      id: 'cooling-system',
      title: 'Cooling System & Radiator Repair',
      description: 'Coolant flushing, radiator patching, water pump diagnostics, and thermostat valve replacements.',
      icon: 'Thermometer',
      category: 'repair',
      estimatedDuration: '1 - 3 Hours',
      startingPrice: 'From $120'
    },
    {
      id: 'muffler-exhaust',
      title: 'Muffler & Exhaust Repair',
      description: 'Catalytic converter fittings, exhaust leak patches, hanger replacements, and emission tune optimization.',
      icon: 'Layers',
      category: 'repair',
      estimatedDuration: '1 - 2 Hours',
      startingPrice: 'From $99'
    },
    {
      id: 'battery-service',
      title: 'Battery Service & Replacement',
      description: 'Volt tests, terminal baking restoration, corrosion cleaning, and swap-outs for premium interstate units.',
      icon: 'Battery',
      category: 'maintenance',
      estimatedDuration: '20 - 30 Mins',
      startingPrice: 'From $25'
    },
    {
      id: 'tune-ups',
      title: 'Vehicle Maintenance & Tune-Ups',
      description: 'Interval checkups representing major manufacturers specifications (30k/60k/90k mileage intervals).',
      icon: 'ShieldCheck',
      category: 'maintenance',
      estimatedDuration: '2 - 4 Hours',
      startingPrice: 'From $135'
    },
    {
      id: 'welding-brazing',
      title: 'Welding & Brazing Services',
      description: 'Specialized minor fabrication, chassis support structural welding, and custom exhaust bracket brazing.',
      icon: 'Flame',
      category: 'specialty',
      estimatedDuration: '1 - 3 Hours',
      startingPrice: 'From $120'
    }
  ];

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Wrench': return <Wrench className="w-6 h-6" />;
      case 'Droplet': return <Droplet className="w-6 h-6" />;
      case 'Disc': return <Disc className="w-6 h-6" />;
      case 'Cpu': return <Cpu className="w-6 h-6" />;
      case 'Settings': return <Settings className="w-6 h-6" />;
      case 'Gauge': return <Gauge className="w-6 h-6" />;
      case 'Wind': return <Wind className="w-6 h-6" />;
      case 'Zap': return <Zap className="w-6 h-6" />;
      case 'Thermometer': return <Thermometer className="w-6 h-6" />;
      case 'Compass': return <Compass className="w-6 h-6" />;
      case 'Battery': return <Battery className="w-6 h-6" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6" />;
      case 'Flame': return <Flame className="w-6 h-6" />;
      case 'Layers': return <Layers className="w-6 h-6" />;
      default: return <Wrench className="w-6 h-6" />;
    }
  };

  const categories = [
    { value: 'all', label: 'All Services' },
    { value: 'maintenance', label: 'Maintenance & Care' },
    { value: 'repair', label: 'Mechanical Repair' },
    { value: 'diagnostics', label: 'Diagnostics & Systems' },
    { value: 'specialty', label: 'Specialty & Custom' }
  ];

  const filteredServices = useMemo(() => {
    return servicesList.filter(service => {
      const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
      const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            service.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <section id="services" className="py-20 md:py-28 bg-[#111111] border-y border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 text-red-400 font-semibold text-sm uppercase tracking-wider bg-red-950/40 px-3.5 py-1 rounded-full border border-red-900/40">
            <Sparkles className="w-4 h-4 text-red-500" />
            <span>Our Professional Automotive Services</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-display tracking-tight text-white animate-fade-in">
            Professional Vehicle Care
          </h2>
          <p className="text-zinc-350 text-md sm:text-lg font-light leading-relaxed">
            Auto Tune Service Centre provides complete minor and major repairs. Use the explorer below to discover options, approximate durations, and initiate direct bookings.
          </p>
          <div className="h-1 w-20 bg-red-650 mx-auto rounded"></div>
        </div>

        {/* Filters & Search Control Bar */}
        <div className="bg-[#1a1a1a] rounded-2xl border border-zinc-850 p-4 sm:p-6 mb-10 flex flex-col md:flex-row gap-4 items-center justify-between" id="services-search-filter-bar">
          
          {/* Categories select row (or bullet pills on desktop) */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto" id="filter-pills-container">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat.value
                    ? 'bg-red-600 text-white shadow-lg shadow-red-655/20'
                    : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-850 hover:text-white border border-zinc-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input field */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-zinc-450 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search services (e.g. brakes)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-sm focus:outline-none focus:border-red-500 focus:bg-zinc-900 transition-all text-white placeholder-zinc-500"
              id="service-search-input"
            />
          </div>

        </div>

        {/* Dynamic Service Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8" id="services-grid-list">
            {filteredServices.map((service) => (
              <div 
                key={service.id}
                className="bg-zinc-900/40 border border-zinc-850 rounded-2xl p-6 hover:border-zinc-700/80 hover:bg-zinc-900 transition-all duration-300 flex flex-col justify-between group transform hover:-translate-y-1 shadow-2xl"
                id={`service-card-${service.id}`}
              >
                <div className="space-y-4">
                  {/* Icon Block */}
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-red-950/40 text-red-500 rounded-xl group-hover:bg-red-600 group-hover:text-white border border-red-900/30 transition-all duration-300">
                      {getIconComponent(service.icon)}
                    </div>
                    <span className="text-[11px] font-bold uppercase py-1 px-2.5 bg-zinc-800 text-zinc-400 rounded-full select-none border border-zinc-750">
                      {service.category}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold font-display text-white group-hover:text-red-500 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-zinc-400 text-sm leading-relaxed font-light">
                      {service.description}
                    </p>
                  </div>
                </div>

                {/* Card footer details & Book triggers */}
                <div className="mt-6 pt-5 border-t border-zinc-850 space-y-4">
                  <div className="flex items-center justify-between text-xs text-zinc-400 font-medium">
                    <span className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      <span>{service.estimatedDuration}</span>
                    </span>
                    <span className="font-bold text-white bg-red-950/30 text-red-400 px-2.5 py-1 rounded border border-red-900/30">
                      {service.startingPrice}
                    </span>
                  </div>

                  <button
                    onClick={() => onSelectServiceForBooking(service.id)}
                    className="w-full flex items-center justify-center space-x-2 py-3 bg-zinc-950/80 hover:bg-red-600 border border-zinc-800 hover:border-red-600 font-bold text-sm text-white rounded-xl transition-all duration-200 cursor-pointer shadow group-hover:shadow-red-600/10"
                  >
                    <span>Book Service</span>
                    <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:translate-x-1 group-hover:text-white transition-all" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-zinc-900/50 rounded-2xl border border-dashed border-zinc-800 p-8">
            <div className="p-4 bg-zinc-950 text-zinc-500 border border-zinc-800 rounded-full w-14 h-14 flex items-center justify-center mx-auto mb-4">
              <Search className="w-6 h-6" />
            </div>
            <p className="text-lg font-bold text-white">No matching services found</p>
            <p className="text-sm text-zinc-450 max-w-sm mx-auto mt-1">We likely support your required service! Try broad terms like "oil" or click "All Services" pill above.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
              className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-semibold text-xs rounded-lg transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Specialty Note Column */}
        <div className="mt-12 bg-[#1a1a1a] text-white p-6 md:p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between border border-zinc-850 gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <h4 className="text-lg font-bold font-display tracking-tight">Need custom welding/brazing or specific fleet inspections?</h4>
            <p className="text-zinc-400 text-sm font-light">We offer tailor-made structural services for commercial fleet layouts and classic vintage rebuilds.</p>
          </div>
          <button
            onClick={() => onSelectServiceForBooking('general-repair')}
            className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-sm rounded-xl cursor-pointer transition-colors shadow-lg shadow-red-600/10 shrink-0 transform active:scale-95"
          >
            Request Custom Quotation
          </button>
        </div>

      </div>
    </section>
  );
}
