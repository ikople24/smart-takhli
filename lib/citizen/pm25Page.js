// lib/citizen/pm25Page.js
// logic ล้วนของหน้า /pm25 (โฉมใหม่ — handoff "PM 2.5 page redesign" แบบ 3b)
// ระดับ/สีใช้ pm25Level เท่านั้น (เกณฑ์ คพ. เดียวกับ getPm25LevelInfo) — ห้ามตั้งเกณฑ์ใหม่ที่นี่
import { pm25Level } from "./pm25Level";

// ข้อความคำแนะนำแบบสั้นตามดีไซน์ (ย่อจาก prevention ใน getPm25LevelInfo) — key ตาม pm25Level
const ADVICE = {
  verygood: {
    headline: "อากาศสดชื่น เหมาะกับกิจกรรมกลางแจ้ง",
    general: "ทำกิจกรรมกลางแจ้งและท่องเที่ยวได้ตามปกติ",
    risk: "ทำกิจกรรมได้ตามปกติ",
  },
  good: {
    headline: "อากาศดี ออกไปข้างนอกได้ตามปกติ",
    general: "ทำกิจกรรมกลางแจ้งและท่องเที่ยวได้ตามปกติ",
    risk: "ทำกิจกรรมได้ตามปกติ",
  },
  moderate: {
    headline: "คนทั่วไปออกข้างนอกได้ กลุ่มเสี่ยงควรระวัง",
    general: "ทำกิจกรรมกลางแจ้งได้ตามปกติ",
    risk: "ถ้าไอ หายใจลำบาก หรือระคายเคืองตา ควรลดเวลาอยู่กลางแจ้ง",
  },
  unhealthy: {
    headline: "ลดเวลาอยู่กลางแจ้ง และใส่หน้ากากเมื่อออกนอกบ้าน",
    general: "เฝ้าระวังสุขภาพ ลดกิจกรรมกลางแจ้ง ใช้อุปกรณ์ป้องกันเมื่อจำเป็น",
    risk: "ลดกิจกรรมกลางแจ้ง ถ้ามีอาการ เช่น แน่นหน้าอก ปวดศีรษะ ใจเต้นผิดปกติ ควรพบแพทย์",
  },
  hazardous: {
    headline: "ทุกคนควรอยู่ในอาคาร หลีกเลี่ยงกิจกรรมกลางแจ้ง",
    general: "หลีกเลี่ยงกิจกรรมกลางแจ้งและพื้นที่มลพิษสูง ใช้อุปกรณ์ป้องกัน",
    risk: "อยู่ในอาคาร หากมีอาการทางสุขภาพควรพบแพทย์ทันที",
  },
};

export function pm25Advice(value) {
  return ADVICE[pm25Level(value).key] || null;
}

// ตำแหน่ง marker บนแถบสเกล 0–100 (เกิน 100 ติดขอบขวา)
export function scaleMarkerPct(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(100, n));
}

const UP = "#C2410C";
const DOWN = "#1B935A";
const FLAT = "#6B6880";

// "HH:mm" + n ชม. (วนข้ามเที่ยงคืน) — dataTime ของ GISTDA เป็นเวลาไทย "YYYY-MM-DD HH:mm"
function addHours(dataTime, n) {
  const m = /(\d{2}):(\d{2})$/.exec(dataTime || "");
  if (!m) return `+${n} ชม.`;
  return `${String((Number(m[1]) + n) % 24).padStart(2, "0")}:${m[2]}`;
}

// แนวโน้ม 3 ชม. จาก GISTDA — แสดงเฉพาะ "ส่วนต่าง" forecast − GISTDA ล่าสุด
// ไม่วางตัวเลขดิบของสองแหล่ง (เครื่องวัดจุดเดียว vs ดาวเทียมทั้งตำบล) ชนกัน
export function gistdaTrend(gistda) {
  const base = Number(gistda?.pm25);
  const forecast = (gistda?.forecast || []).slice(0, 3);
  if (!Number.isFinite(base) || !forecast.some((v) => v != null && Number.isFinite(Number(v)))) {
    return null;
  }
  const now = Math.round(base);
  const hours = [0, 1, 2].map((i) => {
    const raw = forecast[i];
    const time = addHours(gistda.dataTime, i + 1);
    if (raw == null || !Number.isFinite(Number(raw))) return { time, text: "–", color: FLAT, diff: null };
    const d = Math.round(Number(raw)) - now;
    if (d > 0) return { time, text: `↑ +${d}`, color: UP, diff: d };
    if (d < 0) return { time, text: `↓ −${-d}`, color: DOWN, diff: d };
    return { time, text: "→ 0", color: FLAT, diff: 0 };
  });
  // เทียบชั่วโมงที่ 3 (ถ้าว่างใช้ชั่วโมงสุดท้ายที่มีค่า)
  const last = [...hours].reverse().find((h) => h.diff !== null);
  const d = last?.diff ?? 0;
  if (d > 0) return { hours, label: "ฝุ่นมีแนวโน้มเพิ่มขึ้น", color: UP };
  if (d < 0) return { hours, label: "ฝุ่นมีแนวโน้มลดลง", color: DOWN };
  return { hours, label: "ฝุ่นทรงตัว", color: FLAT };
}

const FULL_DAY = {
  "อา.": "อาทิตย์",
  "จ.": "จันทร์",
  "อ.": "อังคาร",
  "พ.": "พุธ",
  "พฤ.": "พฤหัสบดี",
  "ศ.": "ศุกร์",
  "ส.": "เสาร์",
};

// "06/12/2569" → "6/12"
function shortDm(dmy) {
  const [d, m] = String(dmy || "").split("/");
  return d && m ? `${Number(d)}/${Number(m)}` : String(dmy || "");
}

// วันนี้ตามเวลาไทยรูปแบบเดียวกับ dailyAverages ("12/12/2569")
export function bangkokThaiDmy(date = new Date()) {
  const [y, m, d] = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Bangkok",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .format(date)
    .split("-");
  return `${d}/${m}/${Number(y) + 543}`;
}

function toBar(value, max) {
  const lv = pm25Level(value);
  return { color: lv.dot, text: lv.chipText, label: lv.label, heightPct: Math.max(6, (value / max) * 100) };
}

// 7 วันล่าสุด (เก่า → ใหม่) — วันนี้ = ค่าล่าสุด (ค่าเฉลี่ยของวันนี้ใน snapshot ยังไม่ครบวัน)
export function buildWeek(dailyAverages, latestPm, todayDmy = bangkokThaiDmy()) {
  const rows = (dailyAverages || [])
    .map((d) => ({ ...d, avg: Number(d.avg) }))
    .filter((d) => Number.isFinite(d.avg) && d.avg > 0);
  const past = rows.filter((d) => d.date !== todayDmy);
  const todayRow = rows.find((d) => d.date === todayDmy);
  const latest = parseFloat(latestPm);
  const todayValue = Number.isFinite(latest) && latest > 0 ? Math.round(latest) : todayRow?.avg;

  const items = todayValue
    ? [...past.slice(-6), { date: todayDmy, avg: todayValue, dayName: todayRow?.dayName, today: true }]
    : past.slice(-7);
  if (!items.length) return { days: [], stats: null };

  const values = items.map((d) => d.avg);
  const max = Math.max(60, ...values);
  const days = items.map((d) => ({
    date: d.date,
    value: d.avg,
    today: !!d.today,
    short: d.today ? "วันนี้" : d.dayName || shortDm(d.date),
    full: d.today ? `วันนี้ ${shortDm(d.date)}` : `${FULL_DAY[d.dayName] || ""} ${shortDm(d.date)}`.trim(),
    ...toBar(d.avg, max),
  }));
  const stats = {
    min: Math.min(...values),
    avg: Math.round(values.reduce((a, b) => a + b, 0) / values.length),
    max: Math.max(...values),
  };
  return { days, stats };
}

// ค่าเฉลี่ยรายเดือน (เก่า → ใหม่) สเกลคงที่ 0–60
export function buildMonths(monthlyAverages) {
  const rows = (monthlyAverages || []).filter((m) => Number.isFinite(Number(m.avg)));
  if (!rows.length) return null;
  const bars = rows.map((m) => {
    const lv = pm25Level(m.avg);
    return {
      key: m.key,
      name: m.name,
      fullName: m.fullName,
      value: Number(m.avg),
      color: lv.dot,
      heightPct: Math.min(100, (Number(m.avg) / 60) * 100),
    };
  });
  const first = rows[0];
  const last = rows[rows.length - 1];
  const yearOf = (m) => String(m.fullName || "").split(" ")[1] || "";
  const range =
    yearOf(first) === yearOf(last)
      ? `${first.name} – ${last.fullName}`
      : `${first.fullName} – ${last.fullName}`;
  return { bars, range };
}
