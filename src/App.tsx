import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Process from './components/Process';
import SEOSection from './components/SEOSection';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [activeBookingService, setActiveBookingService] = useState<string>('general-repair');

  // Triggered when a guest clicks "Book Service" in the navigation bar or Hero main CTA
  const handleOpenBooking = (serviceId?: string) => {
    if (serviceId) {
      setActiveBookingService(serviceId);
    }
    
    // Smoothly scroll down to the scheduler form container
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Called when they click on a specific service card button
  const handleSelectServiceForBooking = (serviceId: string) => {
    setActiveBookingService(serviceId);
    
    // Smooth scroll down to the contact form box
    const formBox = document.getElementById('booking-form-box');
    if (formBox) {
      formBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 selection:bg-red-600 selection:text-white" id="app-root-container">
      {/* Sticky Top Header Navigation */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Sections Body */}
      <main className="flex-grow">
        
        {/* Unit 1: High-Performance Hero Showcase */}
        <Hero onOpenBooking={() => handleOpenBooking()} />

        {/* Unit 2: Local experts narrative detailed About section */}
        <About />

        {/* Unit 3: Interactive service catalog catalog cards list with search/filters */}
        <Services onSelectServiceForBooking={handleSelectServiceForBooking} />

        {/* Unit 4: Why Choose Us metrics grids */}
        <WhyChooseUs />

        {/* Unit 5: Five-step journey Process flowchart */}
        <Process />

        {/* Unit 6: Niagara local SEO section context */}
        <SEOSection />

        {/* Unit 7: Realistic verified testimonials sliders & grid view toggle */}
        <Testimonials />

        {/* Unit 8: Expandable FAQ accordion checklists */}
        <FAQ />

        {/* Unit 9: Contact Coordinates, Hours list, Google Map and Booking Form scheduler */}
        <Contact selectedServiceId={activeBookingService} />

      </main>

      {/* Unit 10: Quick links, social handles, dynamic Legal modalities, and Copyright */}
      <Footer />
    </div>
  );
}
