import { siteConfig } from "@/config/site";

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export interface OfficeStatus {
  open: boolean;
  /** e.g. "Open until 6:00 pm, Dubai time" or "Back Monday 9:00 am, Dubai time" */
  text: string;
}

const formatHour = (hour: number) => {
  const suffix = hour < 12 ? "am" : "pm";
  const twelve = hour % 12 === 0 ? 12 : hour % 12;
  return `${twelve}:00 ${suffix}`;
};

/** Whether the Dubai team is working at `now`, and when they are back if not. */
export function officeStatus(now: Date, hours = siteConfig.hours): OfficeStatus {
  const local = new Date(now.getTime() + hours.utcOffsetHours * 3_600_000);
  const day = local.getUTCDay();
  const hour = local.getUTCHours();
  const workingDays: readonly number[] = hours.workingDays;
  const isWorkingDay = workingDays.includes(day);

  if (isWorkingDay && hour >= hours.openHour && hour < hours.closeHour) {
    return { open: true, text: `Open until ${formatHour(hours.closeHour)}, Dubai time` };
  }

  let back = "today";
  if (!(isWorkingDay && hour < hours.openHour)) {
    let next = day;
    do next = (next + 1) % 7;
    while (!workingDays.includes(next));
    back = DAY_NAMES[next];
  }
  return { open: false, text: `Back ${back} ${formatHour(hours.openHour)}, Dubai time` };
}
