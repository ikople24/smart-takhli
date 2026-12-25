// components/citizen/home/ComplaintCTA.tsx
import type { FestiveTheme } from "@/lib/festive/theme";
import { festiveArt } from "@/components/citizen/festive/art";

// ระยะบน: คริสต์มาสเผื่อโบว์ที่ล้นขอบ · ระยะขวา: กันข้อความทับของประดับ
const FESTIVE_SPACING = { christmas: "mt-12 pr-24", newyear: "mt-4 pr-28" } as const;

export default function ComplaintCTA({ onStart, festive = null }: { onStart: () => void; festive?: FestiveTheme | null }) {
  const CtaDeco = festive ? festiveArt[festive].CtaDeco : null;
  return (
    <button
      type="button"
      onClick={onStart}
      className={`fx relative mx-4 ${festive ? FESTIVE_SPACING[festive] : "mt-3 pr-5"} block w-[calc(100%-2rem)] rounded-[20px] bg-gradient-to-br from-[#7C3AED] to-[#9050F0] py-4 pl-5 text-left shadow-[0_10px_22px_rgba(124,58,237,0.30)]`}
    >
      {festive === "christmas" && <span aria-hidden className="absolute inset-y-0 right-11 w-6 bg-[#FFC53D]" />}
      {CtaDeco && <CtaDeco />}
      <div className="text-[15px] font-semibold text-white">พบปัญหาในพื้นที่?</div>
      <div className="mt-0.5 text-balance text-xs text-white/80">แจ้งเทศบาลได้เลย ติดตามสถานะได้ทุกขั้นตอน</div>
      <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-[#7C3AED]">
        เริ่มแจ้งเรื่อง
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
          <path d="m9 6 6 6-6 6" />
        </svg>
      </span>
    </button>
  );
}
