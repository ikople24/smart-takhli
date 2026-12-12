// ค่า PM2.5 จาก GISTDA (pm25.gistda.or.th) — ค่าประมาณจากดาวเทียม + แบบจำลอง
// เฉลี่ยทั้งพื้นที่ตำบล ใช้เป็น "ค่าเทียบ" กับเซนเซอร์ DustBoy ของเทศบาล
// เก็บเฉพาะตำบลตาคลี 1 document ทับทุกชั่วโมง (ไม่เก็บประวัติ)
// API ไม่มีเอกสารทางการ — เรียกเฉพาะใน cron เท่านั้น หน้า public อ่านจาก Mongo
export const GISTDA_BASE = "https://pm25.gistda.or.th/rest";
export const GISTDA_AMPHOE_ID = 6007; // อ.ตาคลี
export const GISTDA_TAMBON_ID = 600701; // ต.ตาคลี (พื้นที่เทศบาล)
export const GISTDA_FRESH_MS = 3 * 60 * 60 * 1000;

function round1(value) {
  if (value === null || value === undefined || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? Math.round(n * 10) / 10 : null;
}

// GISTDA ส่ง dt เป็น "2026-12-12T20:00:00.000Z" แต่ตัวเลขคือ "เวลาไทย" (ตรงกับ
// datetimeThai "เวลา 20:00 น.") — Z ผิด ห้ามส่งเข้า new Date() ตรง ๆ
// คืน "YYYY-MM-DD HH:mm" (เวลาไทย)
export function parseGistdaLocalTime(dt) {
  const m = /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})/.exec(String(dt || ""));
  return m ? `${m[1]} ${m[2]}` : null;
}

export function normalizeGistdaTambon(json, tambonId = GISTDA_TAMBON_ID) {
  if (!json || Number(json.status) !== 200 || !Array.isArray(json.data)) {
    throw new Error(`GISTDA ตอบกลับผิดรูปแบบ: ${json?.errMsg || json?.status || "no data"}`);
  }
  const row = json.data.find((r) => Number(r?.tb_idn) === tambonId);
  if (!row) throw new Error(`GISTDA: ไม่พบตำบล ${tambonId}`);

  const pm25 = round1(row.pm25);
  if (pm25 === null) throw new Error(`GISTDA: ค่า pm25 ของตำบล ${tambonId} ไม่ใช่ตัวเลข`);

  return {
    tambonId,
    tambonName: row.tb_tn || "",
    pm25,
    avg24h: round1(row.pm25Avg24hr),
    forecast: [row.pred1, row.pred2, row.pred3].map(round1), // +1, +2, +3 ชม.
    dataTime: parseGistdaLocalTime(row.dt),
  };
}

// dataTime "YYYY-MM-DD HH:mm" (เวลาไทย) อายุไม่เกิน 3 ชม.
export function isGistdaFresh(dataTime, now = new Date()) {
  if (!dataTime) return false;
  const t = new Date(`${dataTime.replace(" ", "T")}:00+07:00`).getTime();
  if (!Number.isFinite(t)) return false;
  return now.getTime() - t <= GISTDA_FRESH_MS;
}

export async function fetchGistdaTakhli({ timeoutMs = 20000 } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(
      `${GISTDA_BASE}/getPm25byTambonPred3?ap_idn=${GISTDA_AMPHOE_ID}`,
      { signal: controller.signal, headers: { Accept: "application/json" } }
    );
    if (!res.ok) throw new Error(`GISTDA HTTP ${res.status}`);
    return normalizeGistdaTambon(await res.json());
  } finally {
    clearTimeout(timer);
  }
}
