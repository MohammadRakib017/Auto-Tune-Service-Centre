import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Calendar, 
  Clock, 
  Send, 
  Sparkles, 
  CheckCircle,
  AlertCircle,
  HelpCircle,
  Wrench,
  Navigation
} from 'lucide-react';
import { BookingSubmission } from '../types';

interface ContactProps {
  selectedServiceId?: string;
  onBookingSuccess?: (booking: BookingSubmission & { bookingId: string }) => void;
}

export default function Contact({ selectedServiceId, onBookingSuccess }: ContactProps) {
  // Form Booking values
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleMake, setVehicleMake] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [vehicleYear, setVehicleYear] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [serviceId, setServiceId] = useState(selectedServiceId || 'general-repair');
  const [symptoms, setSymptoms] = useState('');

  // Local storage lists of simulated bookings to track user session
  const [activeBookings, setActiveBookings] = useState<any[]>([]);

  // Validation state
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof BookingSubmission, string>>>({});
  const [successMsg, setSuccessMsg] = useState(false);
  const [simulatedBookingDetails, setSimulatedBookingDetails] = useState<any | null>(null);

  // Sync selected service when changed from services parent cards
  useEffect(() => {
    if (selectedServiceId) {
      setServiceId(selectedServiceId);
      // Automatically scroll to booking form container for better client focus
      const formEl = document.getElementById('booking-form-box');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [selectedServiceId]);

  // Read saved local bookings
  useEffect(() => {
    try {
      const saved = localStorage.getItem('autotune_bookings');
      if (saved) {
        setActiveBookings(JSON.parse(saved));
      }
    } catch (e) {
      console.log('Localstorage inaccessible:', e);
    }
  }, []);

  const businessHours = [
    { day: 'Monday', hours: '8:00 AM - 5:00 PM', status: 'open' },
    { day: 'Tuesday', hours: '8:00 AM - 5:00 PM', status: 'open' },
    { day: 'Wednesday', hours: '8:00 AM - 5:00 PM', status: 'open' },
    { day: 'Thursday', hours: '8:00 AM - 5:00 PM', status: 'open' },
    { day: 'Friday', hours: '8:00 AM - 5:00 PM', status: 'open' },
    { day: 'Saturday', hours: 'Closed', status: 'closed' },
    { day: 'Sunday', hours: 'Closed', status: 'closed' }
  ];

  const servicesDropdownOptions = [
    { id: 'general-repair', label: 'General Auto Repair' },
    { id: 'oil-change', label: 'Oil Change & Filter Service' },
    { id: 'brake-repair', label: 'Brake Repair & Inspection' },
    { id: 'engine-diagnostics', label: 'Engine Diagnostics' },
    { id: 'minor-engine', label: 'Minor Engine Repair' },
    { id: 'transmission', label: 'Transmission Service' },
    { id: 'tire-wheel', label: 'Tire & Wheel Service' },
    { id: 'alignment', label: 'Wheel Alignment' },
    { id: 'ac-repair', label: 'Air Conditioning (A/C) Repair' },
    { id: 'electrical', label: 'Electrical System Repair' },
    { id: 'cooling-system', label: 'Cooling System & Radiator Repair' },
    { id: 'muffler-exhaust', label: 'Muffler & Exhaust Repair' },
    { id: 'battery-service', label: 'Battery Service & Replacement' },
    { id: 'tune-ups', label: 'Vehicle Maintenance & Tune-Ups' },
    { id: 'welding-brazing', label: 'Welding & Brazing Services' }
  ];

  // Client side validation logic
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Partial<Record<keyof BookingSubmission, string>> = {};

    if (!fullName.trim()) errors.fullName = 'Full Name is required.';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      errors.email = 'Email address is required.';
    } else if (!emailRegex.test(email)) {
      errors.email = 'Please provide a valid email address.';
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (!phone.trim()) {
      errors.phone = 'Phone number is required.';
    } else if (phoneDigits.length < 10) {
      errors.phone = 'Please provide a valid 10-digit phone number.';
    }

    if (!vehicleMake.trim()) errors.vehicleMake = 'Vehicle Make is required (e.g. Ford).';
    if (!vehicleModel.trim()) errors.vehicleModel = 'Vehicle Model is required.';
    
    const currentYear = new Date().getFullYear();
    const yearNum = parseInt(vehicleYear);
    if (!vehicleYear.trim()) {
      errors.vehicleYear = 'Vehicle Year is required.';
    } else if (isNaN(yearNum) || yearNum < 1950 || yearNum > currentYear + 1) {
      errors.vehicleYear = `Year must be between 1950 and ${currentYear + 1}.`;
    }

    if (!preferredDate) {
      errors.preferredDate = 'Please select a preferred date.';
    } else {
      const selected = new Date(preferredDate);
      const today = new Date();
      today.setHours(0,0,0,0);
      if (selected < today) {
        errors.preferredDate = 'Date cannot be in the past.';
      }
      // Check if Sunday or Saturday
      const dayOfWeek = selected.getDay(); // 0 is Sunday, 6 is Saturday
      if (dayOfWeek === 0 || dayOfWeek === 6) {
        errors.preferredDate = 'Workshop is closed on weekends. Please pick Mon-Fri.';
      }
    }

    if (!preferredTime) errors.preferredTime = 'Please select a preferred arrival hour.';

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      // Scroll to the first error
      const firstErrorKey = Object.keys(errors)[0] as keyof BookingSubmission;
      const element = document.getElementById(`booking-${firstErrorKey}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        element.focus();
      }
      return;
    }

    setFormErrors({});
    
    // Simulate Booking Creation
    const randomId = 'AT-' + Math.floor(100000 + Math.random() * 900000);
    const serviceLabel = servicesDropdownOptions.find(o => o.id === serviceId)?.label || 'General Auto Repair';
    
    const newBooking = {
      bookingId: randomId,
      fullName,
      email,
      phone,
      vehicleMake,
      vehicleModel,
      vehicleYear,
      preferredDate,
      preferredTime,
      serviceId,
      serviceLabel,
      symptoms,
      submittedAt: new Date().toISOString()
    };

    // Save state
    const updatedBookings = [newBooking, ...activeBookings];
    setActiveBookings(updatedBookings);
    try {
      localStorage.setItem('autotune_bookings', JSON.stringify(updatedBookings));
    } catch (err) {
      console.log('Could not persist booking:', err);
    }

    setSimulatedBookingDetails(newBooking);
    setSuccessMsg(true);

    if (onBookingSuccess) {
      onBookingSuccess(newBooking);
    }

    // Reset fields
    setFullName('');
    setEmail('');
    setPhone('');
    setVehicleMake('');
    setVehicleModel('');
    setVehicleYear('');
    setPreferredDate('');
    setPreferredTime('');
    setSymptoms('');
  };

  const removeSavedBooking = (id: string) => {
    const nextList = activeBookings.filter(b => b.bookingId !== id);
    setActiveBookings(nextList);
    try {
      localStorage.setItem('autotune_bookings', JSON.stringify(nextList));
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-zinc-950 overflow-hidden relative border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 text-red-400 font-semibold text-sm uppercase tracking-wider bg-red-955/35 px-3.5 py-1 rounded-full border border-red-900/30">
            <Calendar className="w-4 h-4 text-red-500 animate-pulse" />
            <span>Schedule Online & Find Our Location</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold font-display tracking-tight text-white animate-fade-in">
            Book Appointment & Contact Us
          </h2>
          <p className="text-zinc-350 text-md sm:text-lg font-light leading-relaxed font-sans">
            Have queries, require immediate assistance, or want to lock down an appointment slot? Submit the fast scheduler below, call our helpline, or drop by our Cropp St shop.
          </p>
          <div className="h-1 w-20 bg-red-650 mx-auto rounded"></div>
        </div>

        {/* Core Layout Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Sub-Column: Coordinates, Timings, and Google Map */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Quick Contact Info Cards */}
            <div className="bg-zinc-900/40 border border-zinc-850 rounded-2xl p-6 space-y-5" id="contact-coordinates-box">
              <h3 className="text-lg font-bold font-display text-white border-b border-zinc-805 pb-3">
                Auto Tune Workshop Coordinates
              </h3>
              
              <div className="space-y-4 text-sm">
                
                {/* Address Item */}
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">Our Address</p>
                    <p className="text-zinc-300">6815 Cropp St, Niagara Falls, ON L2E 7E4, Canada</p>
                    <a 
                      href="https://maps.google.com/?q=6815+Cropp+St,+Niagara+Falls,+ON+L2E+7E4" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-xs font-bold text-red-400 flex items-center gap-1 hover:underline mt-1 cursor-pointer"
                    >
                      <Navigation className="w-3 h-3 text-red-500" />
                      <span>Get Driving Directions</span>
                    </a>
                  </div>
                </div>

                {/* Phone Item */}
                <div className="flex items-start space-x-3 border-t border-zinc-800/80 pt-4">
                  <Phone className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">Direct Workshop Helpline</p>
                    <a href="tel:+19053747822" className="text-lg font-bold text-red-500 hover:underline">
                      +1 (905) 374-7822
                    </a>
                    <p className="text-xs text-zinc-450">Tap to call our mechanics directly during open shift hours.</p>
                  </div>
                </div>

                {/* Email Item */}
                <div className="flex items-start space-x-3 border-t border-zinc-800/80 pt-4">
                  <Mail className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">Digital Email Queries</p>
                    <a href="mailto:autotuneniagara@gmail.com" className="text-zinc-300 hover:text-red-400 font-medium hover:underline">
                      autotuneniagara@gmail.com
                    </a>
                    <p className="text-xs text-zinc-450">Expect a response within 12 - 24 hours.</p>
                  </div>
                </div>

                {/* Social media item */}
                <div className="flex items-start space-x-3 border-t border-zinc-800/80 pt-4">
                  <Facebook className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">Social Connections</p>
                    <a 
                      href="https://www.facebook.com/AutoTuneServiceCentre/" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-xs font-bold text-blue-400 hover:underline"
                    >
                      Visit Official Auto Tune Facebook
                    </a>
                  </div>
                </div>

              </div>

            </div>

            {/* Shift Timings Card */}
            <div className="bg-[#121212] text-white rounded-2xl p-6 border border-zinc-850 shadow-md">
              <h3 className="text-lg font-bold font-display text-white border-b border-zinc-800 pb-3 flex items-center space-x-2">
                <Clock className="w-5 h-5 text-red-550 animate-spin-slow" />
                <span>Workshop Service Hours</span>
              </h3>
              
              <div className="mt-4 space-y-2.5">
                {businessHours.map((schedule, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="font-medium text-neutral-300">{schedule.day}</span>
                    <div className="flex items-center space-x-2 font-mono">
                      <span className={schedule.status === 'open' ? 'text-emerald-400' : 'text-neutral-550'}>
                        {schedule.hours}
                      </span>
                      <span className={`w-1.5 h-1.5 rounded-full ${schedule.status === 'open' ? 'bg-emerald-400 animate-pulse' : 'bg-neutral-600'}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Embedded Google Map iframe - styled precisely */}
            <div className="border-4 border-zinc-900 bg-zinc-900 rounded-2xl shadow-lg relative overflow-hidden h-[260px]">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2912.441!2d-79.088!3d43.09!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d343!2s6815%20Cropp%20St%2C%20Niagara%20Falls%2C%20ON%20L2E%207E4%20Canada!5e0!3m2!1sen!2sca!4v1!5m2!1sen!2sca"
                className="w-full h-full border-none absolute inset-0 z-10"
                allowFullScreen={true}
                loading="lazy"
                title="Google Maps: Auto Tune Service Centre Address Location" 
                referrerPolicy="no-referrer"
              />
            </div>

          </div>

          {/* Right Sub-Column: Booking and Contact Form with Complete validation */}
          <div className="lg:col-span-7" id="booking-form-box">
            
            {successMsg && simulatedBookingDetails ? (
              /* If Booking Succeeded visually */
              <div className="bg-emerald-950/20 border-2 border-emerald-900/60 p-8 rounded-3xl space-y-6 text-left animate-in fade-in duration-300 shadow-xl">
                <div className="flex items-center space-x-3 text-emerald-400">
                  <CheckCircle className="w-8 h-8 shrink-0 text-emerald-500" />
                  <div>
                    <h3 className="text-xl font-bold font-display tracking-tight">Booking Request Logged!</h3>
                    <p className="text-xs text-emerald-550">Reference: <strong>{simulatedBookingDetails.bookingId}</strong></p>
                  </div>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-zinc-300 bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
                  <p className="text-zinc-300 leading-relaxed font-light">
                    Hi <strong>{simulatedBookingDetails.fullName}</strong>, thank you for choosing Auto Tune. We have successfully logged your booking proposal for <strong>{simulatedBookingDetails.preferredDate}</strong> at approximately <strong>{simulatedBookingDetails.preferredTime}</strong>.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 pt-3 border-t border-zinc-800">
                    <div>
                      <p className="text-[10px] uppercase text-zinc-400 font-bold block">VEHICLE DETAILS</p>
                      <p className="font-semibold text-zinc-100">
                        {simulatedBookingDetails.vehicleYear} {simulatedBookingDetails.vehicleMake} {simulatedBookingDetails.vehicleModel}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-zinc-400 font-bold block">TARGET SERVICE</p>
                      <p className="font-semibold text-red-400">{simulatedBookingDetails.serviceLabel}</p>
                    </div>
                  </div>

                  {simulatedBookingDetails.symptoms && (
                    <div className="mt-3">
                      <p className="text-[10px] uppercase text-zinc-400 font-bold">CLIENT LOG COMMENTS</p>
                      <p className="text-zinc-300 italic bg-zinc-950 p-2.5 rounded-lg border border-zinc-800 mt-1">
                        "{simulatedBookingDetails.symptoms}"
                      </p>
                    </div>
                  )}
                </div>

                <div className="bg-emerald-950/45 p-4 rounded-xl border border-emerald-900/30 text-xs text-emerald-300 font-medium">
                  <p>
                    👉 <strong>Note:</strong> Our garage foreman will review the schedule and text or call you at <strong>{simulatedBookingDetails.phone}</strong> shortly to confirm your dispatch slot. If there are any urgent weather-related delays, we will notify you immediately.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => setSuccessMsg(false)}
                    className="flex-1 py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-sm rounded-xl cursor-pointer transition text-center"
                  >
                    Create Another Slot
                  </button>
                  <a
                    href="tel:+19053747822"
                    className="flex-1 py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-sm rounded-xl text-center shadow-md cursor-pointer transition"
                  >
                    Call To Expedite
                  </a>
                </div>
              </div>
            ) : (
              /* booking input form fields */
              <form 
                onSubmit={handleBookingSubmit}
                className="bg-zinc-900/40 border border-zinc-850 p-6 sm:p-8 rounded-3xl space-y-5 shadow-xl text-left relative"
                noValidate
              >
                <div className="border-b border-zinc-800 pb-3">
                  <h3 className="text-xl font-bold text-white font-display">Service Booking & Inquiries</h3>
                  <p className="text-xs text-zinc-400 mt-0.5">Prepare your repair proposal. Guaranteed reply from our head mechanic.</p>
                </div>

                <div className="space-y-4">
                  
                  {/* Row 1: Name and Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="booking-fullName" className="text-xs text-zinc-300 font-bold block mb-1.5">
                        Your Full Name *
                      </label>
                      <input
                        id="booking-fullName"
                        type="text"
                        placeholder="John Doe"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className={`w-full py-2.5 px-3.5 bg-zinc-950 border rounded-xl text-sm text-white transition focus:outline-none ${
                          formErrors.fullName ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-zinc-800 focus:border-red-500'
                        }`}
                      />
                      {formErrors.fullName && (
                        <span className="text-[11px] text-red-500 font-semibold mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 text-red-400" />
                          <span>{formErrors.fullName}</span>
                        </span>
                      )}
                    </div>

                    <div>
                      <label htmlFor="booking-phone" className="text-xs text-zinc-300 font-bold block mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        placeholder="905-374-7822"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className={`w-full py-2.5 px-3.5 bg-zinc-950 border rounded-xl text-sm text-white transition focus:outline-none ${
                          formErrors.phone ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-zinc-800 focus:border-red-500'
                        }`}
                      />
                      {formErrors.phone && (
                        <span className="text-[11px] text-red-500 font-semibold mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 text-red-400" />
                          <span>{formErrors.phone}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Email */}
                  <div>
                    <label htmlFor="booking-email" className="text-xs text-zinc-300 font-bold block mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      placeholder="john.doe@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full py-2.5 px-3.5 bg-zinc-950 border rounded-xl text-sm text-white transition focus:outline-none ${
                        formErrors.email ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-zinc-800 focus:border-red-500'
                      }`}
                    />
                    {formErrors.email && (
                      <span className="text-[11px] text-red-500 font-semibold mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3 text-red-400" />
                        <span>{formErrors.email}</span>
                      </span>
                    )}
                  </div>

                  {/* Row 3: Vehicle make model year */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-zinc-800 pt-4">
                    <div>
                      <label htmlFor="booking-vehicleMake" className="text-xs text-zinc-300 font-bold block mb-1.5">
                        Vehicle Make *
                      </label>
                      <input
                        id="booking-vehicleMake"
                        type="text"
                        placeholder="Toyota, Ford, etc."
                        value={vehicleMake}
                        onChange={(e) => setVehicleMake(e.target.value)}
                        className={`w-full py-2.5 px-3.5 bg-zinc-950 border rounded-xl text-sm text-white transition focus:outline-none ${
                          formErrors.vehicleMake ? 'border-red-500' : 'border-zinc-800 focus:border-red-500'
                        }`}
                      />
                      {formErrors.vehicleMake && (
                        <span className="text-[11px] text-red-500 font-semibold mt-1 flex items-center gap-1">
                          <span>{formErrors.vehicleMake}</span>
                        </span>
                      )}
                    </div>

                    <div>
                      <label htmlFor="booking-vehicleModel" className="text-xs text-zinc-300 font-bold block mb-1.5">
                        Vehicle Model *
                      </label>
                      <input
                        id="booking-vehicleModel"
                        type="text"
                        placeholder="RAV4, Civic, etc."
                        value={vehicleModel}
                        onChange={(e) => setVehicleModel(e.target.value)}
                        className={`w-full py-2.5 px-3.5 bg-zinc-950 border rounded-xl text-sm text-white transition focus:outline-none ${
                          formErrors.vehicleModel ? 'border-red-500' : 'border-zinc-800 focus:border-red-500'
                        }`}
                      />
                      {formErrors.vehicleModel && (
                        <span className="text-[11px] text-red-500 font-semibold mt-1 flex items-center gap-1">
                          <span>{formErrors.vehicleModel}</span>
                        </span>
                      )}
                    </div>

                    <div>
                      <label htmlFor="booking-vehicleYear" className="text-xs text-zinc-300 font-bold block mb-1.5">
                        Vehicle Year *
                      </label>
                      <input
                        id="booking-vehicleYear"
                        type="text"
                        placeholder="2018"
                        maxLength={4}
                        value={vehicleYear}
                        onChange={(e) => setVehicleYear(e.target.value)}
                        className={`w-full py-2.5 px-3.5 bg-zinc-950 border rounded-xl text-sm text-white transition focus:outline-none ${
                          formErrors.vehicleYear ? 'border-red-500' : 'border-zinc-800 focus:border-red-500'
                        }`}
                      />
                      {formErrors.vehicleYear && (
                        <span className="text-[11px] text-red-500 font-semibold mt-1 flex items-center gap-1">
                          <span>{formErrors.vehicleYear}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Row 4: Select Service drop down */}
                  <div className="border-t border-zinc-800 pt-4">
                    <label htmlFor="booking-serviceId" className="text-xs text-zinc-300 font-bold block mb-1.5">
                      Service Type *
                    </label>
                    <select
                      id="booking-serviceId"
                      value={serviceId}
                      onChange={(e) => setServiceId(e.target.value)}
                      className="w-full py-2.5 px-3.5 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-white focus:outline-none focus:border-red-500 cursor-pointer"
                    >
                      {servicesDropdownOptions.map((option) => (
                        <option key={option.id} value={option.id} className="bg-zinc-900 text-white">
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Row 5: Scheduled Date & Time preference */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="booking-preferredDate" className="text-xs text-zinc-300 font-bold block mb-1.5">
                        Preferred Arrival Date *
                      </label>
                      <input
                        id="booking-preferredDate"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className={`w-full py-2.5 px-3.5 bg-zinc-950 border rounded-xl text-sm text-white transition focus:outline-none cursor-pointer ${
                          formErrors.preferredDate ? 'border-red-500' : 'border-zinc-800 focus:border-red-500'
                        }`}
                      />
                      {formErrors.preferredDate && (
                        <span className="text-[11px] text-red-500 font-semibold mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 text-red-500 inline shrink-0" />
                          <span className="leading-tight">{formErrors.preferredDate}</span>
                        </span>
                      )}
                    </div>

                    <div>
                      <label htmlFor="booking-preferredTime" className="text-xs text-zinc-300 font-bold block mb-1.5">
                        Preferred Arrival Hour *
                      </label>
                      <select
                        id="booking-preferredTime"
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className={`w-full py-2.5 px-3.5 bg-zinc-950 border rounded-xl text-sm text-white transition focus:outline-none cursor-pointer ${
                          formErrors.preferredTime ? 'border-red-500' : 'border-zinc-800 focus:border-red-500'
                        }`}
                      >
                        <option value="" className="bg-zinc-900 text-zinc-400">Select hour preference</option>
                        <option value="Early (8:00 AM - 10:00 AM)" className="bg-zinc-900 text-white">Early (8:00 AM - 10:00 AM)</option>
                        <option value="Midday (10:00 AM - 12:00 PM)" className="bg-zinc-900 text-white">Midday (10:00 AM - 12:00 PM)</option>
                        <option value="Afternoon (1:00 PM - 3:00 PM)" className="bg-zinc-900 text-white">Afternoon (1:00 PM - 3:00 PM)</option>
                        <option value="Late (3:00 PM - 5:00 PM)" className="bg-zinc-900 text-white">Late (3:00 PM - 5:00 PM)</option>
                      </select>
                      {formErrors.preferredTime && (
                        <span className="text-[11px] text-red-500 font-semibold mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 text-red-400 inline shrink-0" />
                          <span>{formErrors.preferredTime}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Row 6: Symptoms commentary */}
                  <div>
                    <label htmlFor="booking-symptoms" className="text-xs text-zinc-300 font-bold block mb-1.5">
                      Describe Symptoms / Request Details (Optional)
                    </label>
                    <textarea
                      id="booking-symptoms"
                      rows={3}
                      placeholder="My check engine light is blinking, steering pulls left, or standard brake pads inspection..."
                      value={symptoms}
                      onChange={(e) => setSymptoms(e.target.value)}
                      className="w-full py-2.5 px-3.5 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-white transition focus:outline-none focus:border-red-500 resize-none"
                    />
                  </div>

                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-red-650 hover:bg-red-700 active:bg-red-800 text-white font-bold rounded-xl text-sm transition-all shadow-md shadow-red-650/10 cursor-pointer flex items-center justify-center space-x-2 border-none"
                >
                  <Send className="w-4.5 h-4.5" />
                  <span>Submit Booking Proposal</span>
                </button>

                <p className="text-[10px] text-zinc-500 text-center leading-relaxed">
                  🔒 By clicking submit, your proposed arrival schedule and details are validated and saved securely in your browser's local sandbox storage to customize your experience.
                </p>

              </form>
            )}

            {/* Current Active Bookings Session Manager */}
            {activeBookings.length > 0 && (
              <div className="mt-8 bg-zinc-900/40 border border-zinc-850 rounded-3xl p-6 text-left space-y-4 shadow-md animate-in fade-in duration-300">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                  <h4 className="text-sm font-bold font-display text-white flex items-center gap-1.5">
                    <Wrench className="w-4 h-4 text-red-500 animate-pulse" />
                    <span>Your Scheduled Visits ({activeBookings.length})</span>
                  </h4>
                  <span className="text-[10px] uppercase font-bold text-red-400">Local Cache</span>
                </div>
                
                <p className="text-xs text-zinc-400">
                  The visits you scheduled during this session appear below. You can cancel them at any time.
                </p>

                <div className="space-y-3" id="active-booking-session-cards">
                  {activeBookings.map((bk) => (
                    <div 
                      key={bk.bookingId}
                      className="bg-zinc-950 border border-zinc-800 p-4 rounded-xl flex items-center justify-between text-xs hover:border-red-550 transition-colors"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-zinc-300 bg-zinc-900 px-1.5 py-0.5 rounded text-[10px]/none">
                            {bk.bookingId}
                          </span>
                          <span className="font-bold text-white">{bk.vehicleYear} {bk.vehicleMake} {bk.vehicleModel}</span>
                        </div>
                        <p className="text-zinc-350">
                          🚘 Scheduled: <span className="font-semibold text-red-400">{bk.serviceLabel}</span> on <strong>{bk.preferredDate}</strong> at <strong>{bk.preferredTime}</strong>
                        </p>
                      </div>

                      <button
                        onClick={() => removeSavedBooking(bk.bookingId)}
                        className="py-1 px-2.5 bg-zinc-900 hover:bg-red-950/40 hover:text-red-400 text-zinc-400 border border-zinc-800 hover:border-red-900 font-semibold rounded-lg transition-colors cursor-pointer text-[10px]"
                      >
                        Cancel Proposal
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
