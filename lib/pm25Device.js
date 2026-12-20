// ค่าสดจากเครื่องวัดของเทศบาล (ESP8266 → POST /api/pm25/device-ingest → pm25_device_readings)
// ใช้ในโหมด "device_with_api_fallback": ค่าล่าสุดจากเครื่องวัด · สรุปรายวัน/รายเดือนยังใช้ cache DustBoy
// logic ล้วน (ไม่ import Mongo) — ตัวอ่าน DB อยู่ที่ getLatestDeviceReading() ใน lib/pm25Sync.js
export const DEVICE_FRESH_MS = 30 * 60 * 1000; // เครื่องส่งราว 10 นาที/ครั้ง — เกิน 30 นาทีถือว่าขาดการเชื่อมต่อ
export const DEVICE_STATION_NAME = "เครื่องวัดของเทศบาลเมืองตาคลี";

function bangkokParts(date) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Bangkok",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(date)
      .map((p) => [p.type, p.value])
  );
  return parts;
}

// 1 document ของ pm25_device_readings → รูป latest เดียวกับ DustBoy/Sheet
// { pm25: "48", Time: "11:59:21", date_select: "14/12/2569", stationName }
export function deviceReadingToLatest(doc) {
  if (!doc || doc.pm25 === null || doc.pm25 === undefined) return null;
  const pm = Number(doc.pm25);
  const at = doc.recordedAt ? new Date(doc.recordedAt) : null;
  if (!Number.isFinite(pm) || !at || !Number.isFinite(at.getTime())) return null;
  const p = bangkokParts(at);
  return {
    pm25: String(Math.round(pm)),
    Time: `${p.hour}:${p.minute}:${p.second}`,
    date_select: `${p.day}/${p.month}/${Number(p.year) + 543}`,
    stationName: DEVICE_STATION_NAME,
  };
}

export function isDeviceReadingFresh(recordedAt, now = new Date()) {
  if (!recordedAt) return false;
  const t = new Date(recordedAt).getTime();
  if (!Number.isFinite(t)) return false;
  return now.getTime() - t <= DEVICE_FRESH_MS;
}
