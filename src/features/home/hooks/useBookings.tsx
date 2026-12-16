import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import type { BookingRecord, BookingUpdateInput } from '../types';

export interface CreateBookingInput extends Omit<BookingRecord, 'id' | 'referenceCode' | 'status' | 'createdAt'> {
  referenceCode?: string;
}

export interface BookingsContextValue {
  bookings: BookingRecord[];
  addBooking: (input: CreateBookingInput) => BookingRecord;
  updateBooking: (bookingId: string, updates: BookingUpdateInput) => void;
  cancelBooking: (bookingId: string) => void;
}

const BookingsContext = createContext<BookingsContextValue | null>(null);

export interface BookingsProviderProps {
  children: ReactNode;
}

const buildReferenceCode = (sequence: number): string =>
  `HMR-${String(4820 + sequence).padStart(4, '0')}`;

export const BookingsProvider = ({ children }: BookingsProviderProps) => {
  const [bookings, setBookings] = useState<BookingRecord[]>([]);

  const addBooking = useCallback((input: CreateBookingInput): BookingRecord => {
    let createdRecord: BookingRecord | null = null;

    setBookings((current) => {
      const nextSequence = current.length + 1;
      const record: BookingRecord = {
        ...input,
        id: `booking-${Date.now()}-${nextSequence}`,
        referenceCode: input.referenceCode ?? buildReferenceCode(nextSequence),
        status: 'confirmed',
        createdAt: new Date().toLocaleTimeString('en-PK', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      createdRecord = record;
      return [record, ...current];
    });

    if (!createdRecord) {
      createdRecord = {
        ...input,
        id: `booking-${Date.now()}`,
        referenceCode: input.referenceCode ?? buildReferenceCode(1),
        status: 'confirmed',
        createdAt: 'Just now',
      };
    }

    return createdRecord;
  }, []);

  const updateBooking = useCallback((bookingId: string, updates: BookingUpdateInput) => {
    setBookings((current) =>
      current.map((booking) =>
        booking.id === bookingId
          ? {
              ...booking,
              ...updates,
            }
          : booking,
      ),
    );
  }, []);

  const cancelBooking = useCallback((bookingId: string) => {
    setBookings((current) =>
      current.map((booking) =>
        booking.id === bookingId
          ? {
              ...booking,
              status: 'cancelled',
            }
          : booking,
      ),
    );
  }, []);

  const value = useMemo<BookingsContextValue>(
    () => ({
      bookings,
      addBooking,
      updateBooking,
      cancelBooking,
    }),
    [bookings, addBooking, updateBooking, cancelBooking],
  );

  return <BookingsContext.Provider value={value}>{children}</BookingsContext.Provider>;
};

export const useBookings = (): BookingsContextValue => {
  const context = useContext(BookingsContext);

  if (!context) {
    throw new Error('useBookings must be used within a BookingsProvider.');
  }

  return context;
};
