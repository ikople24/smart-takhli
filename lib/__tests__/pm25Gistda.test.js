import { describe, it, expect } from "vitest";
import {
  GISTDA_TAMBON_ID,
  parseGistdaLocalTime,
  normalizeGistdaTambon,
  isGistdaFresh,
} from "@/lib/pm25Gistda";

// ตัดมาจาก response จริงของ getPm25byTambonPred3?ap_idn=6007 (12 ธ.ค. 2569 20:00 น.)
const sample = {
  status: 200,
  errMsg: "",
  data: [
    {
      tb_tn: "หนองโพ",
      tb_idn: 600706,
      pm25: 44.56664806547619,
      dt: "2026-12-12T20:00:00.000Z",
      pm25Avg24hr: 51.063693770151296,
      pred1: 44.05,
      pred2: 44.85,
      pred3: 44.21,
    },
    {
      tb_tn: "ตาคลี",
      tb_en: "Takhli",
      tb_idn: 600701,
      pm25: 42.780560365657216,
      dt: "2026-12-12T20:00:00.000Z",
      pm25Avg24hr: 51.070382239482655,
      pred1: 43.37879550579897,
      pred2: 44.60430090206186,
      pred3: 44.37874516752577,
    },
  ],
  datetimeThai: { dateThai: "วันเสาร์ที่ 12 ธันวาคม 2569", timeThai: "เวลา 20:00 น." },
};

describe("parseGistdaLocalTime", () => {
  it("อ่าน dt เป็นเวลาไทยตรง ๆ — GISTDA ติด Z มาทั้งที่เป็นเวลาไทย ห้ามแปลงโซน", () => {
    expect(parseGistdaLocalTime("2026-12-12T20:00:00.000Z")).toBe("2026-12-12 20:00");
  });

  it("คืน null เมื่อรูปแบบไม่ถูกต้อง", () => {
    expect(parseGistdaLocalTime(undefined)).toBeNull();
    expect(parseGistdaLocalTime("12/12/2026")).toBeNull();
  });
});

describe("normalizeGistdaTambon", () => {
  it("ดึงเฉพาะตำบลตาคลี ปัดทศนิยม 1 ตำแหน่ง", () => {
    expect(normalizeGistdaTambon(sample)).toEqual({
      tambonId: GISTDA_TAMBON_ID,
      tambonName: "ตาคลี",
      pm25: 42.8,
      avg24h: 51.1,
      forecast: [43.4, 44.6, 44.4],
      dataTime: "2026-12-12 20:00",
    });
  });

  it("forecast ที่ไม่ใช่ตัวเลขกลายเป็น null ไม่ทำให้ทั้งก้อนพัง", () => {
    const data = [{ ...sample.data[1], pred2: null }];
    expect(normalizeGistdaTambon({ ...sample, data }).forecast).toEqual([43.4, null, 44.4]);
  });

  it("โยน error เมื่อ status ไม่ใช่ 200 หรือไม่มี data", () => {
    expect(() => normalizeGistdaTambon({ status: 500, data: [] })).toThrow();
    expect(() => normalizeGistdaTambon(null)).toThrow();
  });

  it("โยน error เมื่อไม่พบตำบลตาคลี", () => {
    expect(() => normalizeGistdaTambon({ ...sample, data: [sample.data[0]] })).toThrow(/600701/);
  });

  it("โยน error เมื่อ pm25 ไม่ใช่ตัวเลข", () => {
    const data = [{ ...sample.data[1], pm25: null }];
    expect(() => normalizeGistdaTambon({ ...sample, data })).toThrow();
  });
});

describe("isGistdaFresh", () => {
  // 20:00 เวลาไทย = 13:00Z
  it("ข้อมูลอายุไม่เกิน 3 ชม. ถือว่าใช้ได้", () => {
    expect(isGistdaFresh("2026-12-12 20:00", new Date("2026-12-12T15:59:00Z"))).toBe(true);
  });

  it("ข้อมูลเก่ากว่า 3 ชม. ถือว่าหมดอายุ", () => {
    expect(isGistdaFresh("2026-12-12 20:00", new Date("2026-12-12T16:01:00Z"))).toBe(false);
  });

  it("ไม่มีเวลา = หมดอายุ", () => {
    expect(isGistdaFresh(null)).toBe(false);
  });
});
