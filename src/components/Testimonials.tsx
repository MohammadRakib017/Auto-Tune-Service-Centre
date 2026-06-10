import React, { useState } from 'react';
import { Star, MessageSquare, Quote, Sparkles, SlidersHorizontal, Grid, ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import { TestimonialItem } from '../types';

export default function Testimonials() {
  const [filterTag, setFilterTag] = useState<string>('all');
  const [viewStyle, setViewStyle] = useState<'grid' | 'slideshow'>('grid');
  const [slideshowIndex, setSlideshowIndex] = useState(0);

  const testimonials: TestimonialItem[] = [
    {
      id: '1',
      name: 'Sarah Jenkins',
      location: 'Niagara Falls, ON',
      rating: 5,
      date: '2026-05-12',
      serviceReceived: 'Engine Diagnostics & Minor Repair',
      comment: 'Excellent and highly professional service! The check engine light came on during my commute. The team hooked up their scanner immediately, pinpointed a faulty oxygen sensor, and replaced it within two hours. They even showed me the faulty part and explained the data output. Absolute peace of mind!'
    },
    {
      id: '2',
      name: 'David Miller',
      location: 'Chippawa, ON',
      rating: 5,
      date: '2026-05-29',
      serviceReceived: 'Brake Repair & Rotor Machining',
      comment: 'Very fair pricing. I got several quotes around Niagara Falls for my Toyota Sienna’s front brakes, and Auto Tune gave me the most honest and transparent estimate. No random upcharges, just solid, high-quality replacement work. The car stops perfectly silent now. Highly recommend.'
    },
    {
      id: '3',
      name: 'Elena Rostova',
      location: 'Stamford, ON',
      rating: 5,
      date: '2026-06-02',
      serviceReceived: 'Tire Service & Wheel Alignment',
      comment: 'Super fast repairs and unbelievably friendly staff! I came in for a seasonal tire swap and a laser wheel alignment. They completed the entire service in about an hour while I relaxed in their clean waiting room. They also recommended a rotation schedule to extend tire tread wear.'
    },
    {
      id: '4',
      name: 'Marcus Vance',
      location: 'Port Robinson, ON',
      rating: 5,
      date: '2026-04-18',
      serviceReceived: 'Transmission Fluid Flush',
      comment: 'Dependable, reliable workmanship. My transmission was shifting a bit rough between second and third gear. Auto Tune diagnosed it as degraded fluid. After their complete system flush, the transmission shifts as smooth as butter. Honest mechanics are hard to find, but these guys are the real deal.'
    },
    {
      id: '5',
      name: 'Amelie Côté',
      location: 'Lundy\'s Lane, ON',
      rating: 5,
      date: '2026-05-25',
      serviceReceived: 'Oil Change & Radiator Service',
      comment: 'Very courteous mechanical crew. They had a packed schedule but still managed to fit me in for a routine oil change and cooling system lookup. The mechanic noticed a small radiator hose clip was completely rusted out and replaced it for free so I wouldn’t get stranded. Excellent local shop!'
    },
    {
      id: '6',
      name: 'Ryan Patel',
      location: 'Clifton Hill, ON',
      rating: 5,
      date: '2026-06-08',
      serviceReceived: 'Spark Plug Swap & Tune-Up',
      comment: 'Great group of honest technicians. Diagnostics were accurate, pricing was lower than dealerships, and the repairs resolved my engine cylinder misfire immediately. Runs like a champ again. Transparent, quick, and thoroughly professional.'
    }
  ];

  const filterCats = [
    { value: 'all', label: 'All Reviews' },
    { value: 'repair', label: 'Repairs' },
    { value: 'pricing', label: 'Fair Pricing' },
    { value: 'fast', label: 'Fast Turnover' }
  ];

  const filteredReviews = testimonials.filter(item => {
    if (filterTag === 'all') return true;
    if (filterTag === 'repair') return item.serviceReceived.includes('Repair') || item.serviceReceived.includes('Diagnostics');
    if (filterTag === 'pricing') return item.comment.toLowerCase().includes('pricing') || item.comment.toLowerCase().includes('honest') || item.comment.toLowerCase().includes('estimate');
    if (filterTag === 'fast') return item.comment.toLowerCase().includes('fast') || item.comment.toLowerCase().includes('hour') || item.comment.toLowerCase().includes('quick');
    return true;
  });

  const nextSlide = () => {
    setSlideshowIndex((prev) => (prev + 1) % filteredReviews.length);
  };

  const prevSlide = () => {
    setSlideshowIndex((prev) => (prev - 1 + filteredReviews.length) % filteredReviews.length);
  };

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-[#1a1a1a] overflow-hidden border-t border-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 text-red-400 font-semibold text-sm uppercase tracking-wider bg-red-950/40 px-3.5 py-1 rounded-full border border-red-900/40">
            <Sparkles className="w-4 h-4 text-red-500" />
            <span>Community Reviews & Testimonials</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-display tracking-tight text-white animate-fade-in animate-duration-500">
            What Our Customers Say
          </h2>
          <p className="text-zinc-350 text-md sm:text-lg font-light leading-relaxed font-sans">
            Read authentic feedback from local Niagara Falls families, commuters, and businesses who rely on Auto Tune Service Centre to manage their vehicles.
          </p>
          <div className="h-1 w-20 bg-red-650 mx-auto rounded"></div>
        </div>

        {/* Filters and View Style Controllers */}
        <div className="flex flex-col sm:flex-row justify-between items-center bg-zinc-950 border border-zinc-850 p-4 rounded-2xl mb-8 gap-4 shadow-inner">
          
          {/* Tag filters */}
          <div className="flex flex-wrap gap-2">
            {filterCats.map((cat) => (
              <button
                key={cat.value}
                onClick={() => {
                  setFilterTag(cat.value);
                  setSlideshowIndex(0);
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-xl transition cursor-pointer ${
                  filterTag === cat.value
                    ? 'bg-red-600 text-white shadow shadow-red-600/10'
                    : 'bg-zinc-900 text-zinc-450 hover:bg-zinc-800 border border-zinc-800 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* View Toggles */}
          <div className="flex items-center space-x-2 bg-zinc-900 border border-zinc-800 p-1.5 rounded-xl text-xs font-semibold text-zinc-300">
            <button
              onClick={() => setViewStyle('grid')}
              className={`flex items-center gap-1 py-1.5 px-3 rounded-lg transition-colors cursor-pointer ${viewStyle === 'grid' ? 'bg-red-600 text-white shadow-sm' : 'hover:text-white bg-transparent'}`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>Grid View</span>
            </button>
            <button
              onClick={() => setViewStyle('slideshow')}
              className={`flex items-center gap-1 py-1.5 px-3 rounded-lg transition-colors cursor-pointer ${viewStyle === 'slideshow' ? 'bg-red-600 text-white shadow-sm' : 'hover:text-white bg-transparent'}`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Slider</span>
            </button>
          </div>

        </div>

        {/* Testimonials Body */}
        {filteredReviews.length > 0 ? (
          viewStyle === 'grid' ? (
            /* Bento Grid Style */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8" id="testimonials-grid-output">
              {filteredReviews.map((item) => (
                <div 
                  key={item.id}
                  className="bg-zinc-950 border border-zinc-850 p-6 rounded-2xl hover:border-zinc-705 transition-all duration-300 relative flex flex-col justify-between shadow-xl"
                  id={`review-${item.id}`}
                >
                  <div className="space-y-4">
                    {/* Quotation icon and Rating stars */}
                    <div className="flex items-center justify-between">
                      <div className="flex space-x-0.5">
                        {[...Array(item.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-red-500 text-red-500" />
                        ))}
                      </div>
                      <Quote className="w-8 h-8 text-red-950/40 shrink-0" />
                    </div>

                    {/* Comment text */}
                    <p className="text-zinc-300 text-sm leading-relaxed font-light italic">
                      "{item.comment}"
                    </p>
                  </div>

                  {/* Customer author profile */}
                  <div className="mt-6 pt-4 border-t border-zinc-850">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center font-bold font-display text-sm shadow">
                        {item.name.charAt(0)}
                      </div>
                      <div className="text-left text-xs">
                        <p className="font-bold text-white flex items-center gap-1">
                          <span>{item.name}</span>
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500 fill-zinc-950" />
                        </p>
                        <p className="text-zinc-400">{item.location}</p>
                        <p className="text-red-400 font-semibold mt-0.5">{item.serviceReceived}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            /* Slideshow View */
            <div className="max-w-3xl mx-auto" id="testimonials-slider-output">
              <div className="bg-zinc-950 border border-zinc-850 rounded-3xl p-8 sm:p-12 relative flex flex-col items-center text-center space-y-6 shadow-2xl transition-all">
                <Quote className="w-16 h-16 text-red-500/10 absolute -top-4 -left-4 stroke-2" />
                
                <div className="flex space-x-1 justify-center">
                  {[...Array(filteredReviews[slideshowIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-red-500 text-red-500" />
                  ))}
                </div>

                <p className="text-zinc-250 text-base sm:text-lg leading-relaxed italic font-light max-w-2xl px-2">
                  "{filteredReviews[slideshowIndex].comment}"
                </p>

                <div className="space-y-1">
                  <p className="font-bold text-white font-display text-lg flex items-center justify-center gap-1.5">
                    <span>{filteredReviews[slideshowIndex].name}</span>
                    <CheckCircle className="w-4 h-4 text-emerald-500 fill-zinc-950" />
                  </p>
                  <p className="text-zinc-450 text-xs">{filteredReviews[slideshowIndex].location}</p>
                  <p className="inline-block text-xs font-bold uppercase tracking-wider text-red-400 bg-red-950/35 px-3.5 py-1 rounded-md border border-red-900/30 mt-1">
                    Verified Service: {filteredReviews[slideshowIndex].serviceReceived}
                  </p>
                </div>

                {/* Left/Right Buttons */}
                <div className="flex items-center space-x-3 pt-4">
                  <button
                    onClick={prevSlide}
                    className="p-3 bg-zinc-900 border border-zinc-800 rounded-full hover:bg-zinc-800 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer"
                    aria-label="Previous review"
                  >
                    <ArrowLeft className="w-4.5 h-4.5 text-zinc-300" />
                  </button>
                  <span className="text-xs text-zinc-400 font-semibold select-none">
                    {slideshowIndex + 1} of {filteredReviews.length}
                  </span>
                  <button
                    onClick={nextSlide}
                    className="p-3 bg-zinc-900 border border-zinc-800 rounded-full hover:bg-zinc-800 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer"
                    aria-label="Next review"
                  >
                    <ArrowRight className="w-4.5 h-4.5 text-zinc-300" />
                  </button>
                </div>
              </div>
            </div>
          )
        ) : (
          <div className="text-center py-10 bg-zinc-950/50 border border-dashed border-zinc-800 rounded-2xl">
            <p className="text-zinc-450 text-sm">No reviews matched this filter choice.</p>
          </div>
        )}

        {/* Call to request review banner */}
        <div className="mt-12 text-center">
          <p className="text-zinc-550 text-xs">
            Are you an Auto Tune customer? 
            <a href="https://www.facebook.com/AutoTuneServiceCentre/" target="_blank" rel="noreferrer" className="text-red-500 font-bold ml-1 hover:underline">
              Leave us a recommendation on our official Facebook Page!
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
