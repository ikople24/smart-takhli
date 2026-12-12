import { requireCronSecret } from "@/lib/pm25CronAuth";
import { syncPm25Hourly, syncPm25Gistda } from "@/lib/pm25Sync";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method not allowed" });
  }

  const sec = requireCronSecret(req);
  if (!sec.ok) {
    return res.status(sec.status).json({ success: false, message: sec.message });
  }

  try {
    // GISTDA แยกอิสระ — ล้มเองได้โดยไม่กระทบสถานะของ DustBoy
    const [result, gistda] = await Promise.all([syncPm25Hourly(), syncPm25Gistda()]);
    const status = result.success ? 200 : 502;
    return res
      .status(status)
      .json({ success: result.success, job: "hourly", ...result, gistda });
  } catch (error) {
    console.error("cron pm25 hourly error:", error);
    return res.status(500).json({
      success: false,
      job: "hourly",
      message: error?.message || "Sync failed",
    });
  }
}
