import { describe, it, expect } from "vitest";
import {
  DEVICE_FRESH_MS,
  deviceReadingToLatest,
  isDeviceReadingFresh,
} from "@/lib/pm25Device";

describe("deviceReadingToLatest", () => {
  // 14/12/2569 11:59:21 เวลาไทย
  const doc = { pm25: 48, temp: 30.5, humidity: 65.6, recordedAt: new Date("2026-12-14T04:59:21.929Z") };

  it("แปลงเป็นรูปแบบ latest เดียวกับ DustBoy/Sheet (pm25 string, Time, date_select พ.ศ.)", () => {
    expect(deviceReadingToLatest(doc)).toEqual({
      pm25: "48",
      Time: "11:59:21",
      date_select: "14/12/2569",
      stationName: "เครื่องวัดของเทศบาลเมืองตาคลี",
    });
  });

  it("ปัดทศนิยมเป็นจำนวนเต็ม", () => {
    expect(deviceReadingToLatest({ ...doc, pm25: 27.6 }).pm25).toBe("28");
  });

  it("ข้ามเที่ยงคืนตามเวลาไทย (UTC ยังเป็นวันก่อน)", () => {
    const d = deviceReadingToLatest({ ...doc, recordedAt: new Date("2026-12-14T17:05:00Z") });
    expect(d.date_select).toBe("15/12/2569");
    expect(d.Time).toBe("00:05:00");
  });

  it("ไม่มีค่า pm25 หรือไม่มีเวลา = null", () => {
    expect(deviceReadingToLatest(null)).toBeNull();
    expect(deviceReadingToLatest({ ...doc, pm25: null })).toBeNull();
    expect(deviceReadingToLatest({ ...doc, recordedAt: null })).toBeNull();
  });

  it("pm25 = 0 ถือว่าใช้ได้ (อากาศสะอาดมาก) ไม่ใช่ไม่มีข้อมูล", () => {
    expect(deviceReadingToLatest({ ...doc, pm25: 0 }).pm25).toBe("0");
  });
});

describe("isDeviceReadingFresh", () => {
  const now = new Date("2026-12-14T05:20:00Z");

  it("ค่าล่าสุดไม่เกิน 30 นาที = สด", () => {
    expect(DEVICE_FRESH_MS).toBe(30 * 60 * 1000);
    expect(isDeviceReadingFresh(new Date("2026-12-14T04:51:00Z"), now)).toBe(true);
  });

  it("เก่ากว่า 30 นาที = ไม่สด (ต้อง fallback DustBoy)", () => {
    expect(isDeviceReadingFresh(new Date("2026-12-14T04:49:00Z"), now)).toBe(false);
  });

  it("ไม่มีเวลา = ไม่สด", () => {
    expect(isDeviceReadingFresh(null, now)).toBe(false);
    expect(isDeviceReadingFresh("not-a-date", now)).toBe(false);
  });
});
