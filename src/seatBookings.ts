export type SeatBooking = {
  id: string;
  pnr: string;
  scheduleCode: string;
  route: string;
  carriage: string;
  seat: string;
  seatClass: string;
  fare: number;
  createdAt: string;
};

const STORAGE_KEY = 'transitiq-seat-bookings';

function makeId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function makePnr(): string {
  const characters = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let index = 0; index < 6; index += 1) {
    code += characters[Math.floor(Math.random() * characters.length)];
  }
  return `TIQ-${code}`;
}

export function loadSeatBookings(): SeatBooking[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is SeatBooking =>
      typeof item === 'object' && item !== null &&
      typeof (item as SeatBooking).id === 'string' &&
      typeof (item as SeatBooking).pnr === 'string' &&
      typeof (item as SeatBooking).seat === 'string'
    );
  } catch {
    return [];
  }
}

export function saveSeatBooking(booking: SeatBooking): void {
  const all = loadSeatBookings();
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify([booking, ...all]));
}

export function removeSeatBooking(id: string): void {
  const all = loadSeatBookings();
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all.filter((booking) => booking.id !== id)));
}

export function createSeatBooking(input: {
  scheduleCode: string;
  route: string;
  carriage: string;
  seat: string;
  seatClass: string;
  fare: number;
}): SeatBooking {
  return {
    id: makeId(),
    pnr: makePnr(),
    createdAt: new Date().toISOString(),
    ...input,
  };
}
