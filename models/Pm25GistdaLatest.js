import mongoose from "mongoose";

// ค่าล่าสุดจาก GISTDA ของ ต.ตาคลี — 1 document (key "default") ทับทุกชั่วโมง
// ไม่เก็บประวัติ · เขียนโดย syncPm25Gistda() ใน lib/pm25Sync.js เท่านั้น
const Pm25GistdaLatestSchema = new mongoose.Schema(
  {
    key: { type: String, default: "default", unique: true },
    tambonId: { type: Number, default: null },
    tambonName: { type: String, default: "" },
    pm25: { type: Number, default: null }, // µg/m³ ค่าชั่วโมงล่าสุด
    avg24h: { type: Number, default: null }, // µg/m³ เฉลี่ย 24 ชม.
    forecast: { type: [Number], default: [] }, // คาดการณ์ +1, +2, +3 ชม.
    dataTime: { type: String, default: null }, // "YYYY-MM-DD HH:mm" เวลาไทย
    syncedAt: { type: Date, default: null },
    lastError: { type: String, default: null },
  },
  { timestamps: true, collection: "pm25_gistda_latest" }
);

export default mongoose.models.Pm25GistdaLatest ||
  mongoose.model("Pm25GistdaLatest", Pm25GistdaLatestSchema);
