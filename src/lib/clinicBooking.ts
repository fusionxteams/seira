const CLINIC_HOURS = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21] as const;

/** Generates available Mon–Sat consultation slots (10 AM – 9 PM) within a date range. */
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

/** Creates a clinic booking reference ID. */
export async function bookClinicSlot(): Promise<{ id: string }> {
  return { id: `SW-${Math.floor(1000 + Math.random() * 9000)}` };
}

/** Cancels a clinic booking slot. */
export async function cancelClinicSlot(): Promise<boolean> {
  return true;
}
