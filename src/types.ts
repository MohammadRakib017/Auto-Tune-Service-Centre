export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'maintenance' | 'repair' | 'specialty' | 'diagnostics';
  estimatedDuration: string;
  startingPrice: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  serviceReceived: string;
  comment: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'services' | 'maintenance';
}

export interface BookingSubmission {
  fullName: string;
  email: string;
  phone: string;
  vehicleMake: string;
  vehicleModel: string;
  vehicleYear: string;
  preferredDate: string;
  preferredTime: string;
  serviceId: string;
  symptoms: string;
}
