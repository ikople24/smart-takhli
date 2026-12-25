import { describe, it, expect } from "vitest";
import { festiveThemeAt, festivePreview } from "../theme";

const at = (s) => festiveThemeAt(new Date(`${s}+07:00`));

describe("festiveThemeAt — ตัดวันตามเวลาไทย", () => {
  it("คริสต์มาสถึงสิ้นวันที่ 30 ธ.ค.", () => {
    expect(at("2026-12-24T23:59:59")).toBeNull();
    expect(at("2026-12-25T00:00:00")).toBe("christmas");
    expect(at("2026-12-30T23:59:59")).toBe("christmas");
  });

  it("ปีใหม่เริ่มเที่ยงคืนเข้าวันที่ 31 ธ.ค. และจบสิ้นวันที่ 3 ม.ค.", () => {
    expect(at("2026-12-31T00:00:00")).toBe("newyear");
    expect(at("2027-01-01T12:00:00")).toBe("newyear");
    expect(at("2027-01-03T23:59:59")).toBe("newyear");
    expect(at("2027-01-04T00:00:00")).toBeNull();
  });

  it("ไม่โผล่ซ้ำปีถัดไป เพราะภาพเป็นของปี 2570", () => {
    expect(at("2027-12-31T12:00:00")).toBeNull();
  });
});

describe("festivePreview", () => {
  it("รับเฉพาะค่าที่รู้จัก", () => {
    expect(festivePreview("?festive=newyear")).toBe("newyear");
    expect(festivePreview("?festive=off")).toBeNull();
    expect(festivePreview("?festive=xyz")).toBeUndefined();
    expect(festivePreview("")).toBeUndefined();
  });
});
