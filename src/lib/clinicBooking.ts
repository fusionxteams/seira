import type { BookedCall, BookingRequest } from '@/components/booking';
import { getWpData } from '@/data/wpBridge';

const CLINIC_HOURS = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19] as const;

/** Generates available Mon–Sat consultation slots (10 AM – 7 PM start, within 10 AM – 8 PM clinic hours). */
export async function getClinicSlots({ from, to }: { from: Date; to: Date }): Promise<Date[]> {
  const slots: Date[] = [];
  const now = Date.now();
  const cursor = new Date(from);
  cursor.setUTCHours(0, 0, 0, 0);

  while (cursor.getTime() < to.getTime()) {
    if (cursor.getUTCDay() !== 0) {
      for (const hour of CLINIC_HOURS) {
        const slot = new Date(cursor);
        slot.setHours(hour, 0, 0, 0);
        const t = slot.getTime();
        if (t > now && t >= from.getTime() && t < to.getTime()) {
          slots.push(slot);
        }
      }
    }
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return slots;
}

/** Creates a clinic booking (persisted in WordPress + schedules 24h & 5h WhatsApp reminders when inside WP). */
export async function bookClinicSlot(
  request?: BookingRequest,
  treatment = 'Consultation',
): Promise<{ id: string }> {
  const restUrl = getWpData()?.restUrl;
  if (restUrl && request) {
    const res = await fetch(`${restUrl.replace(/\/$/, '')}/bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: request.name,
        phone: request.phone,
        email: request.email,
        note: request.note,
        treatment,
        start: request.start.toISOString(),
        timeZone: request.timeZone,
      }),
    });
    if (!res.ok) {
      throw new Error('Could not confirm booking. Please call +91 84520 70757.');
    }
    const data = (await res.json()) as { id?: string };
    if (data?.id) {
      return { id: data.id };
    }
  }
  return { id: `SW-${Math.floor(1000 + Math.random() * 9000)}` };
}

/** Cancels a clinic booking slot and clears scheduled WhatsApp reminders in WordPress. */
export async function cancelClinicSlot(booking?: BookedCall): Promise<boolean> {
  const restUrl = getWpData()?.restUrl;
  if (restUrl && booking?.id) {
    await fetch(`${restUrl.replace(/\/$/, '')}/bookings/${encodeURIComponent(booking.id)}`, {
      method: 'DELETE',
    });
  }
  return true;
}
