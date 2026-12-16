export interface CustomerContactDetails {
  name: string;
  phone: string;
  email: string;
  address: string;
}

export type BookingMode = 'instant' | 'scheduled';
export type CartMode = BookingMode | 'recurring';

export type TimeOfDay = 'Morning' | 'Afternoon' | 'Evening';

export interface BookingSchedule {
  address: string;
  mode: BookingMode;
  day: string;
  slot: string;
}

export const staticCustomerDetails: CustomerContactDetails = {
  name: 'Hammad',
  phone: '+92 300 000 0000',
  email: 'hammad@example.com',
  address: 'House 12, Street 4, DHA Phase 5, Lahore',
};

export const INSTANT_ARRIVAL_ESTIMATE = 'Usually within 30 minutes';