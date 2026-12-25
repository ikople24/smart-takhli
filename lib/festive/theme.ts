// lib/festive/theme.ts
// ธีมเทศกาลของหน้าแรก — เลือกจาก "วันที่ตามเวลาไทย" ที่เดียวทั้งระบบ
import { formatDateBangkok } from "@/lib/garbage/time";

export type FestiveTheme = "christmas" | "newyear";

/**
 * ช่วงวันที่แสดงธีม (นับรวมวันแรกและวันสุดท้าย) — อยากเลื่อนวันแก้ตรงนี้ที่เดียว
 * ระบุปีเต็มโดยตั้งใจ: ภาพธีมปีใหม่มีเลข 2570 กับแพะปีมะแม ใช้ซ้ำปีอื่นไม่ได้
 */
export const FESTIVE_PERIODS: { theme: FestiveTheme; from: string; to: string }[] = [
  { theme: "christmas", from: "2026-12-25", to: "2026-12-30" },
  { theme: "newyear", from: "2026-12-31", to: "2027-01-03" },
];

export function festiveThemeAt(now: Date): FestiveTheme | null {
  const day = formatDateBangkok(now); // "YYYY-MM-DD" เทียบเป็นข้อความได้ตรงลำดับวัน
  return FESTIVE_PERIODS.find((p) => day >= p.from && day <= p.to)?.theme ?? null;
}

/** ?festive=christmas|newyear|off — ดูธีมล่วงหน้าโดยไม่ต้องรอวันจริง; ค่าอื่น = undefined (ใช้ตามวันที่) */
export function festivePreview(search: string): FestiveTheme | null | undefined {
  const v = new URLSearchParams(search).get("festive");
  if (v === "christmas" || v === "newyear") return v;
  return v === "off" ? null : undefined;
}
