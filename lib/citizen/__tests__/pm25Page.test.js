// lib/citizen/__tests__/pm25Page.test.js
import { describe, it, expect } from "vitest";
import {
  pm25Advice,
  scaleMarkerPct,
  gistdaTrend,
  buildWeek,
  buildMonths,
} from "../pm25Page";

describe("pm25Advice", () => {
  it("มีข้อความ headline/general/risk ครบทุกระดับ", () => {
    for (const v of [10, 20, 30, 50, 100]) {
      const a = pm25Advice(v);
      expect(a.headline).toBeTruthy();
      expect(a.general).toBeTruthy();
      expect(a.risk).toBeTruthy();
    }
  });
  it("ใช้เกณฑ์เดียวกับ pm25Level (ขอบบนรวม)", () => {
    expect(pm25Advice(37.5).headline).toBe("คนทั่วไปออกข้างนอกได้ กลุ่มเสี่ยงควรระวัง");
    expect(pm25Advice(37.6).headline).toBe("ลดเวลาอยู่กลางแจ้ง และใส่หน้ากากเมื่อออกนอกบ้าน");
  });
  it("ไม่มีข้อมูล = null", () => {
    expect(pm25Advice(null)).toBeNull();
  });
});

describe("scaleMarkerPct", () => {
  it("วางตามค่า 0–100 และติดขอบขวาเมื่อเกิน 100", () => {
    expect(scaleMarkerPct(29)).toBe(29);
    expect(scaleMarkerPct(150)).toBe(100);
    expect(scaleMarkerPct(-3)).toBe(0);
    expect(scaleMarkerPct("abc")).toBe(0);
  });
});

describe("gistdaTrend", () => {
  const g = { pm25: 42.8, forecast: [43.4, 44.6, 44.4], dataTime: "2026-12-12 20:00" };

  it("แสดงส่วนต่าง forecast − GISTDA ล่าสุด (ปัดเป็นจำนวนเต็มก่อนลบ)", () => {
    const t = gistdaTrend(g);
    expect(t.hours.map((h) => h.time)).toEqual(["21:00", "22:00", "23:00"]);
    expect(t.hours.map((h) => h.text)).toEqual(["→ 0", "↑ +2", "↑ +1"]);
    expect(t.label).toBe("ฝุ่นมีแนวโน้มเพิ่มขึ้น");
    expect(t.color).toBe("#C2410C");
  });

  it("แนวโน้มลดลงใช้ลบแบบ minus sign และสีเขียว", () => {
    const t = gistdaTrend({ ...g, forecast: [41, 40, 39] });
    expect(t.hours[2].text).toBe("↓ −4");
    expect(t.hours[2].color).toBe("#1B935A");
    expect(t.label).toBe("ฝุ่นมีแนวโน้มลดลง");
  });

  it("ทรงตัวเมื่อชั่วโมงที่ 3 เท่าค่าล่าสุด", () => {
    const t = gistdaTrend({ ...g, forecast: [44, 45, 43] });
    expect(t.label).toBe("ฝุ่นทรงตัว");
    expect(t.color).toBe("#6B6880");
  });

  it("ข้ามเที่ยงคืนได้", () => {
    const t = gistdaTrend({ ...g, dataTime: "2026-12-12 23:00" });
    expect(t.hours.map((h) => h.time)).toEqual(["00:00", "01:00", "02:00"]);
  });

  it("forecast บางช่องว่าง → แสดง –", () => {
    const t = gistdaTrend({ ...g, forecast: [43.4, null, 44.4] });
    expect(t.hours[1].text).toBe("–");
  });

  it("ไม่มี GISTDA หรือไม่มี forecast เลย = null (ซ่อนบล็อก)", () => {
    expect(gistdaTrend(null)).toBeNull();
    expect(gistdaTrend({ ...g, forecast: [null, null, null] })).toBeNull();
    expect(gistdaTrend({ ...g, forecast: [] })).toBeNull();
  });
});

describe("buildWeek", () => {
  const daily = [
    { date: "05/12/2569", avg: 14, dayName: "ส." },
    { date: "06/12/2569", avg: 16, dayName: "อา." },
    { date: "07/12/2569", avg: 18, dayName: "จ." },
    { date: "08/12/2569", avg: 17, dayName: "อ." },
    { date: "09/12/2569", avg: 21, dayName: "พ." },
    { date: "10/12/2569", avg: 27, dayName: "พฤ." },
    { date: "11/12/2569", avg: 31, dayName: "ศ." },
    { date: "12/12/2569", avg: 34, dayName: "ส." },
  ];

  it("7 วันล่าสุด วันนี้ใช้ค่าล่าสุดแทนค่าเฉลี่ยค้างของวันนี้", () => {
    const w = buildWeek(daily, "29", "12/12/2569");
    expect(w.days).toHaveLength(7);
    expect(w.days.map((d) => d.value)).toEqual([16, 18, 17, 21, 27, 31, 29]);
    expect(w.days[6]).toMatchObject({ today: true, short: "วันนี้", full: "วันนี้ 12/12" });
    expect(w.days[0]).toMatchObject({ today: false, short: "อา.", full: "อาทิตย์ 6/12" });
    expect(w.stats).toEqual({ min: 16, avg: 23, max: 31 });
  });

  it("ความสูงแท่ง = max(6%, v / max(60, ค่าสูงสุด))", () => {
    const w = buildWeek(daily, "29", "12/12/2569");
    expect(w.days[0].heightPct).toBeCloseTo((16 / 60) * 100);
    const big = buildWeek(daily, "120", "12/12/2569");
    expect(big.days[6].heightPct).toBe(100);
    const tiny = buildWeek([{ date: "11/12/2569", avg: 1, dayName: "ศ." }], "29", "12/12/2569");
    expect(tiny.days[0].heightPct).toBe(6);
  });

  it("snapshot ยังไม่มีวันนี้ → ต่อท้ายวันนี้จากค่าล่าสุด", () => {
    const w = buildWeek(daily.slice(0, 7), "29", "12/12/2569");
    expect(w.days.map((d) => d.value)).toEqual([16, 18, 17, 21, 27, 31, 29]);
    expect(w.days[6].today).toBe(true);
  });

  it("ไม่มีค่าล่าสุด → ใช้ค่าเฉลี่ยของวันนี้ที่มีอยู่", () => {
    const w = buildWeek(daily, null, "12/12/2569");
    expect(w.days[6]).toMatchObject({ value: 34, today: true });
  });

  it("ไม่มีข้อมูลเลย = days ว่าง stats null", () => {
    expect(buildWeek([], null, "12/12/2569")).toEqual({ days: [], stats: null });
  });
});

describe("buildMonths", () => {
  it("สเกล 0–60 ตัดที่ 100% และสรุปช่วงเดือน", () => {
    const m = buildMonths([
      { key: "2026-01", name: "ม.ค.", fullName: "ม.ค. 2569", avg: 58 },
      { key: "2026-02", name: "ก.พ.", fullName: "ก.พ. 2569", avg: 90 },
      { key: "2026-12", name: "ธ.ค.", fullName: "ธ.ค. 2569", avg: 30 },
    ]);
    expect(m.bars.map((b) => b.heightPct)).toEqual([(58 / 60) * 100, 100, 50]);
    expect(m.range).toBe("ม.ค. – ธ.ค. 2569");
  });

  it("ข้ามปีแสดงปีทั้งสองฝั่ง", () => {
    const m = buildMonths([
      { key: "2026-01", name: "ม.ค.", fullName: "ม.ค. 2569", avg: 58 },
      { key: "2027-01", name: "ม.ค.", fullName: "ม.ค. 2570", avg: 50 },
    ]);
    expect(m.range).toBe("ม.ค. 2569 – ม.ค. 2570");
  });

  it("ไม่มีข้อมูล = null", () => {
    expect(buildMonths([])).toBeNull();
  });
});
