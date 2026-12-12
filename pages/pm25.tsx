// pages/pm25.tsx
// หน้าคุณภาพอากาศ (PM2.5) ฝั่งประชาชน — กดจากการ์ด PM2.5 บนหน้าแรก (ไม่ต้องล็อกอิน)
// แทน modal เดิม (Pm25InfoModalContent ใน components/Pmdata.js) · handoff "PM 2.5 page redesign" แบบ 3b
// ค่าหลัก = เครื่องวัด DustBoy · GISTDA ใช้แค่ "แนวโน้ม" (ส่วนต่าง) + กล่องค่าดาวเทียมด้านล่าง
// ข้อมูลจาก /api/pm25/dashboard (Mongo cache) · ระดับ/สีใช้ pm25Level เท่านั้น
// ใช้ CitizenShell — /pm25 ต้องอยู่ในรายการ citizen route ของ components/Layout.js
import { useEffect, useMemo, useState } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import { ChevronLeft } from "lucide-react";
import CitizenShell from "@/components/citizen/CitizenShell";
import { pm25Level } from "@/lib/citizen/pm25Level";
import {
  pm25Advice,
  scaleMarkerPct,
  gistdaTrend,
  buildWeek,
  buildMonths,
} from "@/lib/citizen/pm25Page";

type Latest = { pm25?: string; Time?: string; date_select?: string; stationName?: string };
type Gistda = {
  tambonName?: string;
  pm25: number;
  avg24h: number | null;
  forecast: (number | null)[];
  dataTime: string | null;
};
type Payload = {
  success: boolean;
  source?: string | null;
  latest?: Latest | null;
  dailyAverages?: { date: string; avg: number; dayName?: string }[];
  monthlyAverages?: { key: string; name: string; fullName: string; avg: number }[];
  gistda?: Gistda | null;
};

// รูปผลลัพธ์ของ lib/citizen/pm25Page.js (ไฟล์ JS — tsc อนุมาน type ของ array ไม่ได้)
type DayBar = {
  date: string;
  value: number;
  today: boolean;
  short: string;
  full: string;
  color: string;
  text: string;
  label: string;
  heightPct: number;
};
type Week = { days: DayBar[]; stats: { min: number; avg: number; max: number } | null };
type MonthBar = { key: string; name: string; fullName: string; value: number; color: string; heightPct: number };
type Months = { bars: MonthBar[]; range: string };

const card = "mx-4 mt-3 rounded-[18px] bg-white shadow-[0_4px_14px_rgba(60,40,100,0.05)]";

// แถบสเกล 0–100: สัดส่วนช่วงตามเกณฑ์ คพ. (15 / 10 / 12.5 / 37.5 / 25+)
const SCALE = [
  { flex: 15, color: "#3B82F6" },
  { flex: 10, color: "#27AE60" },
  { flex: 12.5, color: "#F2A93B" },
  { flex: 37.5, color: "#EA580C" },
  { flex: 25, color: "#DC2626" },
];
const SCALE_TICKS = [
  { at: "15%", label: "15" },
  { at: "25%", label: "25" },
  { at: "37.5%", label: "37.5" },
  { at: "75%", label: "75" },
];

function Header({ time }: { time: string }) {
  const router = useRouter();
  const goBack = () => {
    // เปิดลิงก์ตรง (ไม่มีประวัติในแท็บ) → กลับหน้าแรกแทน
    if (window.history.length > 1) router.back();
    else router.push("/");
  };
  return (
    <div className="flex items-center gap-2.5 px-4 pb-1 pt-4">
      <button
        type="button"
        onClick={goBack}
        aria-label="ย้อนกลับ"
        className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-xl bg-white shadow-[0_4px_14px_rgba(60,40,100,0.06)] active:scale-95"
      >
        <ChevronLeft size={18} strokeWidth={2} color="#1B1830" aria-hidden />
      </button>
      <div>
        <h1 className="text-[17px] font-bold leading-[1.2]">คุณภาพอากาศ</h1>
        <p className="text-[11.5px] text-[#6B6880]">
          ต.ตาคลี{time ? ` · อัปเดต ${time} น.` : ""}
        </p>
      </div>
    </div>
  );
}

function Hero({ pm }: { pm: number | null }) {
  if (pm === null) {
    return (
      <section className="mx-4 mt-3 rounded-[22px] border border-[#ECE9F3] bg-[#F6F5FA] p-5" aria-label="ค่า PM2.5 ล่าสุด">
        <div className="flex items-start justify-between gap-3">
          <span className="text-[11.5px] font-medium text-[#6B6880]">PM2.5 · µg/m³</span>
        </div>
        <div className="mt-3.5 text-[84px] font-bold leading-none tracking-[-2px] text-[#9590A8]">—</div>
        <p className="mt-2.5 text-base font-semibold text-[#6B6880]">ยังไม่มีข้อมูลล่าสุด</p>
      </section>
    );
  }
  const lv = pm25Level(pm);
  const advice = pm25Advice(pm);
  return (
    <section className="mx-4 mt-3 rounded-[22px] p-5" style={{ background: lv.chipBg }} aria-label="ค่า PM2.5 ล่าสุด">
      <div className="flex items-start justify-between gap-3">
        <span
          className="inline-flex items-center gap-1.5 rounded-full bg-white px-[11px] py-[5px] text-xs font-semibold"
          style={{ color: lv.chipText }}
        >
          <span className="h-[7px] w-[7px] rounded-full" style={{ background: lv.dot }} />
          {lv.label}
        </span>
        <span className="text-[11.5px] font-medium text-[#6B6880]">PM2.5 · µg/m³</span>
      </div>
      <div
        className="mt-3.5 text-[84px] font-bold leading-none tracking-[-2px] tabular-nums"
        style={{ color: lv.chipText }}
      >
        {pm}
      </div>
      {advice && <p className="mt-2.5 text-pretty text-base font-semibold">{advice.headline}</p>}

      <div className="relative mt-[18px]" aria-hidden>
        <div className="flex h-2 gap-[3px]">
          {SCALE.map((s, i) => (
            <div
              key={i}
              style={{ flex: s.flex, background: s.color }}
              className={i === 0 ? "rounded-l-full" : i === SCALE.length - 1 ? "rounded-r-full" : ""}
            />
          ))}
        </div>
        <div
          className="absolute -top-[5px] -ml-[9px] h-[18px] w-[18px] rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.25)]"
          style={{ left: `${scaleMarkerPct(pm)}%`, border: `4px solid ${lv.dot}` }}
        />
      </div>
      <div className="relative mt-1.5 h-3.5 text-[10px] text-[#6B6880]" aria-hidden>
        <span className="absolute left-0">0</span>
        {SCALE_TICKS.map((t) => (
          <span key={t.label} className="absolute" style={{ left: t.at }}>
            {t.label}
          </span>
        ))}
        <span className="absolute right-0">100+</span>
      </div>
    </section>
  );
}

function TrendCard({ pm, gistda }: { pm: number | null; gistda: Gistda }) {
  const trend = gistdaTrend(gistda);
  if (!trend) return null;
  const lv = pm25Level(pm);
  return (
    <section className={`${card} px-4 py-3.5`} aria-label="แนวโน้มฝุ่น 3 ชั่วโมงถัดไป">
      <div className="flex items-baseline justify-between">
        <h2 className="text-[13.5px] font-bold">แนวโน้ม 3 ชม.ถัดไป</h2>
        <span className="text-[10.5px] text-[#9590A8]">อ้างอิง GISTDA</span>
      </div>
      <p className="mt-[3px] text-[12.5px] font-semibold" style={{ color: trend.color }}>
        {trend.label}
      </p>
      <div className="mt-2.5 flex gap-2">
        <div className="flex-1 rounded-[14px] py-2.5 text-center" style={{ background: lv.chipBg }}>
          <div className="text-[11px] text-[#6B6880]">ตอนนี้</div>
          <div className="text-lg font-bold tabular-nums" style={{ color: lv.key === "none" ? "#9590A8" : lv.chipText }}>
            {pm ?? "–"}
          </div>
        </div>
        {trend.hours.map((h) => (
          <div key={h.time} className="flex-1 rounded-[14px] bg-[#F6F5FA] py-2.5 text-center">
            <div className="text-[11px] text-[#6B6880]">{h.time}</div>
            <div className="text-lg font-bold tabular-nums" style={{ color: h.color }}>
              {h.text}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function AdviceCard({ pm }: { pm: number | null }) {
  const advice = pm25Advice(pm);
  if (!advice) return null;
  return (
    <section className={`${card} p-4`} aria-label="ควรทำอย่างไร">
      <h2 className="mb-2.5 text-sm font-bold">ควรทำอย่างไร</h2>
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-[86px_1fr] gap-2.5 text-[13px] leading-[1.5]">
          <span className="font-medium text-[#6B6880]">ประชาชนทั่วไป</span>
          <span>{advice.general}</span>
        </div>
        <div className="h-px bg-[#F1F0F5]" />
        <div className="grid grid-cols-[86px_1fr] gap-2.5 text-[13px] leading-[1.5]">
          <span className="font-medium text-[#6B6880]">
            กลุ่มเสี่ยง
            <br />
            <span className="text-[10.5px] font-normal">เด็ก ผู้สูงอายุ ผู้มีโรคประจำตัว</span>
          </span>
          <span>{advice.risk}</span>
        </div>
      </div>
    </section>
  );
}

function WeekCard({ week }: { week: Week }) {
  const [sel, setSel] = useState(week.days.length - 1);
  if (!week.days.length || !week.stats) return null;
  const selected = week.days[Math.min(sel, week.days.length - 1)];
  return (
    <section className={`${card} p-4`} aria-label="ค่าฝุ่นเฉลี่ย 7 วันที่ผ่านมา">
      <div className="flex items-baseline justify-between">
        <h2 className="text-sm font-bold">7 วันที่ผ่านมา</h2>
        <span className="text-[11.5px] text-[#6B6880]">แตะแท่งเพื่อดูค่า</span>
      </div>
      <div className="mt-2 flex items-center gap-2 text-[12.5px]" aria-live="polite">
        <span className="h-2 w-2 rounded-full" style={{ background: selected.color }} />
        <span className="font-semibold">{selected.full}</span>
        <span className="text-[#6B6880]">
          เฉลี่ย {selected.value} µg/m³ · {selected.label}
        </span>
      </div>
      <div className="mt-3 flex h-[120px] items-end gap-2 border-b border-dashed border-[#E4E1EC]">
        {week.days.map((d, i) => (
          <button
            key={d.date}
            type="button"
            onClick={() => setSel(i)}
            aria-label={`${d.full} เฉลี่ย ${d.value} µg/m³ ${d.label}`}
            aria-pressed={i === sel}
            className="flex h-full flex-1 flex-col items-center justify-end gap-1"
          >
            <span className="text-[10.5px] font-semibold tabular-nums" style={{ color: d.text }}>
              {d.value}
            </span>
            <span
              className="block w-full max-w-[30px] rounded-[8px_8px_3px_3px] transition-opacity duration-200"
              style={{ height: `${d.heightPct}%`, background: d.color, opacity: i === sel ? 1 : 0.35 }}
            />
          </button>
        ))}
      </div>
      <div className="mt-1.5 flex gap-2" aria-hidden>
        {week.days.map((d) => (
          <div
            key={d.date}
            className={`flex-1 text-center text-[11px] ${d.today ? "font-bold text-[#7C3AED]" : "text-[#6B6880]"}`}
          >
            {d.short}
          </div>
        ))}
      </div>
      <div className="mt-3.5 grid grid-cols-3 gap-2">
        {[
          ["ต่ำสุด", week.stats.min],
          ["เฉลี่ย", week.stats.avg],
          ["สูงสุด", week.stats.max],
        ].map(([label, v]) => (
          <div key={label} className="rounded-xl bg-[#F6F5FA] px-2.5 py-2">
            <div className="text-[10.5px] text-[#6B6880]">{label}</div>
            <div className="text-base font-bold tabular-nums">{v}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function MonthCard({ months }: { months: Months }) {
  return (
    <section className={`${card} p-4`} aria-label="ค่าเฉลี่ยรายเดือน">
      <h2 className="text-sm font-bold">ค่าเฉลี่ยรายเดือน</h2>
      <p className="mt-0.5 text-[11.5px] text-[#6B6880]">{months.range} · ช่วงหน้าแล้งฝุ่นสูงกว่าปกติ</p>
      <div className="mt-3 flex h-20 items-end gap-[5px]">
        {months.bars.map((m) => (
          <div
            key={m.key}
            title={`${m.fullName} เฉลี่ย ${m.value} µg/m³`}
            className="flex-1 rounded-[5px_5px_2px_2px]"
            style={{ height: `${m.heightPct}%`, background: m.color }}
          />
        ))}
      </div>
      <div className="mt-1.5 flex gap-[5px]" aria-hidden>
        {months.bars.map((m) => (
          <div key={m.key} className="flex-1 text-center text-[9px] text-[#9590A8]">
            {m.name}
          </div>
        ))}
      </div>
    </section>
  );
}

function GistdaCard({ gistda }: { gistda: Gistda }) {
  const lv = pm25Level(gistda.pm25);
  return (
    <section className={`${card} p-4`} aria-label="ค่าจากดาวเทียม GISTDA">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-sm font-bold">ค่าจากดาวเทียม GISTDA</h2>
        <span className="text-[11px] text-[#6B6880]">ทั้ง ต.{gistda.tambonName || "ตาคลี"}</span>
      </div>
      <p className="mb-3 mt-1 text-pretty text-[11.5px] leading-[1.5] text-[#6B6880]">
        ค่าประมาณเฉลี่ยทั้งพื้นที่ มักสูงกว่าเครื่องวัด ณ จุดติดตั้ง จึงไม่เท่ากับตัวเลขด้านบน
      </p>
      <div className="grid grid-cols-2 gap-1.5 text-center">
        <div className="rounded-xl px-0.5 py-2" style={{ background: lv.chipBg }}>
          <div className="text-[10px] text-[#6B6880]">ตอนนี้</div>
          <div className="text-[17px] font-bold tabular-nums" style={{ color: lv.chipText }}>
            {Math.round(gistda.pm25)}
          </div>
        </div>
        <div className="rounded-xl bg-[#F6F5FA] px-0.5 py-2">
          <div className="text-[10px] text-[#6B6880]">เฉลี่ย 24ชม.</div>
          <div className="text-[17px] font-bold tabular-nums">
            {gistda.avg24h != null ? Math.round(gistda.avg24h) : "–"}
          </div>
        </div>
      </div>
    </section>
  );
}

function Skeleton() {
  return (
    <div role="status" aria-label="กำลังโหลดข้อมูลคุณภาพอากาศ">
      <div className="mx-4 mt-3 h-[236px] animate-pulse rounded-[22px] bg-[#ECE9F3]" />
      <div className="mx-4 mt-3 h-[118px] animate-pulse rounded-[18px] bg-[#ECE9F3]" />
      <div className="mx-4 mt-3 h-[130px] animate-pulse rounded-[18px] bg-[#ECE9F3]" />
      <span className="sr-only">กำลังโหลดข้อมูลคุณภาพอากาศ</span>
    </div>
  );
}

export default function Pm25Page() {
  const [data, setData] = useState<Payload | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    const run = () =>
      fetch("/api/pm25/dashboard", { cache: "no-store" })
        .then((r) => r.json())
        .then((d: Payload) => alive && setData(d))
        .catch(() => alive && setData(null))
        .finally(() => alive && setLoading(false));
    run();
    const t = setInterval(run, 60 * 60 * 1000);
    return () => {
      alive = false;
      clearInterval(t);
    };
  }, []);

  const latest = data?.success ? data.latest : null;
  const pmRaw = parseFloat(String(latest?.pm25 ?? ""));
  const pm = Number.isFinite(pmRaw) && pmRaw > 0 ? Math.round(pmRaw) : null;
  const time = latest?.Time?.slice(0, 5) || "";
  const gistda = data?.gistda?.pm25 != null ? data.gistda : null;

  const week = useMemo(
    () => buildWeek(data?.dailyAverages || [], latest?.pm25 ?? null) as Week,
    [data, latest]
  );
  const months = useMemo(() => buildMonths(data?.monthlyAverages || []) as Months | null, [data]);


  return (
    <CitizenShell>
      <Head>
        <title>คุณภาพอากาศ PM2.5 | เทศบาลเมืองตาคลี</title>
        <meta name="description" content="ค่าฝุ่น PM2.5 ล่าสุด แนวโน้ม และคำแนะนำ ต.ตาคลี" />
      </Head>
      <Header time={time} />
      {loading ? (
        <Skeleton />
      ) : (
        <>
          <Hero pm={pm} />
          {gistda && <TrendCard pm={pm} gistda={gistda} />}
          <AdviceCard pm={pm} />
          {/* key: รีเซ็ตแท่งที่เลือกกลับเป็น "วันนี้" เมื่อข้อมูลเปลี่ยน */}
          <WeekCard key={week.days.map((d) => d.date).join()} week={week} />
          {months && <MonthCard months={months} />}
          {gistda && <GistdaCard gistda={gistda} />}
          {latest && (
            <p className="px-4 pb-[18px] pt-3.5 text-center text-[10.5px] text-[#9590A8]">
              {/* จุดติดตั้งเครื่องวัด */}
              ณ วงเวียนพระสังข์ · {latest.date_select} {time} น.
            </p>
          )}
        </>
      )}
    </CitizenShell>
  );
}
