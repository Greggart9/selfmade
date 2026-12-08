export interface HeroDropConfig {
  isHotDrop: boolean; // false = standard lookbook hero (default); true = upcoming drop mode
  dropNumber: string; // e.g. "02"
  dropTitle: string;  // e.g. "WINTER ARCHIVE 101"
  dropEdition: string;// e.g. "STRICTLY 101 NUMBERED PIECES"
  targetDate: string; // ISO date string for countdown target
  description: string;
  badge: string;      // e.g. "UPCOMING DROP"
}

export const HERO_DROP_CONFIG: HeroDropConfig = {
  // Toggle this to true to activate Hot Drop Countdown Mode, or false for Standard Mode
  isHotDrop: false,
  dropNumber: "02",
  dropTitle: "WINTER ARCHIVE 101",
  dropEdition: "STRICTLY 101 NUMBERED PIECES",
  targetDate: "2026-11-28T18:00:00Z",
  description:
    "Engineered in London from custom 480GSM loopback fleece. When piece #101 departs, the silhouette is locked in the archive forever.",
  badge: "NEXT DROP COUNTDOWN",
};
