import { ZONED_DATE_CONFIG as config } from "./zoned-date.config";

const OFFSET_MS = config.offsetHours * config.msPerHour;

/** Shifts an instant so its `getUTC*` getters read as AEST wall-clock time. */
export const toZoned = (date: Date): Date =>
  new Date(date.getTime() + OFFSET_MS);

/** The instant at which the AEST calendar day containing `date` began. */
export function startOfZonedDay(date: Date): Date {
  const zoned = toZoned(date);
  zoned.setUTCHours(0, 0, 0, 0);
  return new Date(zoned.getTime() - OFFSET_MS);
}
