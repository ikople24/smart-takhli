// components/citizen/home/ServiceGrid.tsx
// grid หมวดจาก useMenuStore เดิม แยกสองกลุ่ม: เรื่องร้องเรียน กับ บริการ
// (ลงทะเบียนกายอุปกรณ์/สำรวจการศึกษา ไม่ใช่เรื่องร้องเรียน — เปิด modal คนละตัว
// ใน pages/index.tsx) — id="report-categories" เป็นเป้าเลื่อนของปุ่มแจ้งเรื่อง
import Image from "next/image";
import Link from "next/link";
import { MenuItem } from "@/stores/useMenuStore";

import { SERVICE_LABELS } from "@/lib/citizen/serviceLabels";
import type { FestiveTheme } from "@/lib/festive/theme";

const cardClass =
  "flex flex-col items-center rounded-[16px] bg-white px-2 py-4 shadow-[0_4px_12px_rgba(60,40,100,0.04)] transition hover:-translate-y-0.5";

/** รูปหมวดห้อยเป็นลูกบอลต้นคริสต์มาส / ลอยเป็นลูกโป่ง — ใช้รูปเดิมจากฐานข้อมูล แค่เติมขั้ว/เชือก */
function FestiveFrame({ theme, children }: { theme: FestiveTheme; children: React.ReactNode }) {
  if (theme === "christmas") {
    return (
      <div className="fx -mt-4 origin-top" style={{ animation: "fx-swing 3s ease-in-out infinite" }}>
        <svg aria-hidden="true" width="24" height="26" viewBox="0 0 24 26" className="mx-auto -mb-1 block">
          <path d="M12 0v11" stroke="#B7C6DA" strokeWidth="2" />
          <circle cx="12" cy="13" r="3.5" fill="none" stroke="#D99A14" strokeWidth="2.2" />
          <rect x="4" y="16" width="16" height="10" rx="2.5" fill="#FFC53D" />
        </svg>
        {children}
      </div>
    );
  }
  return (
    <div className="fx origin-bottom" style={{ animation: "fx-float 3s ease-in-out infinite" }}>
      {children}
      <svg aria-hidden="true" width="20" height="22" viewBox="0 0 20 22" className="mx-auto -mt-0.5 block">
        <path d="M10 6Q4 13 11 22" fill="none" stroke="#A79CC9" strokeWidth="2" />
        <path d="M10 0 3 9H17Z" fill="#8B5CF6" />
      </svg>
    </div>
  );
}

function CardInner({ item, festive }: { item: MenuItem; festive: FestiveTheme | null }) {
  const picture = (
    <div className="relative h-16 w-16 overflow-hidden rounded-full">
      <Image src={item.Prob_pic} alt={item.Prob_name} width={64} height={64} className="h-full w-full object-cover" />
    </div>
  );
  return (
    <>
      {festive ? <FestiveFrame theme={festive}>{picture}</FestiveFrame> : picture}
      <span className="mt-2 text-center text-[12px] leading-tight text-[#4A4458]">{item.Prob_name}</span>
    </>
  );
}

// หมวดร้องเรียน → เข้า wizard ขั้น 2 (หมวดตั้งให้แล้ว) · หมวดบริการ → เปิด modal เดิมผ่าน onSelect
function CategoryCard({
  item,
  onSelect,
  festive,
}: {
  item: MenuItem;
  onSelect: (label: string) => void;
  festive: FestiveTheme | null;
}) {
  if (!SERVICE_LABELS.includes(item.Prob_name)) {
    return (
      <Link href={`/report?category=${encodeURIComponent(item.Prob_name)}`} className={cardClass}>
        <CardInner item={item} festive={festive} />
      </Link>
    );
  }
  return (
    <button type="button" onClick={() => onSelect(item.Prob_name)} className={cardClass}>
      <CardInner item={item} festive={festive} />
    </button>
  );
}

function SkeletonGrid({ count }: { count: number }) {
  return (
    <div className="mt-3 grid grid-cols-3 gap-3" role="status" aria-label="กำลังโหลดรายการหมวด">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="h-32 skeleton rounded-[16px] bg-[#E9E4F3]" />
      ))}
      <span className="sr-only">กำลังโหลดรายการหมวด</span>
    </div>
  );
}

export default function ServiceGrid({
  menu,
  loading,
  onSelect,
  festive = null,
}: {
  menu: MenuItem[];
  loading: boolean;
  onSelect: (label: string) => void;
  festive?: FestiveTheme | null;
}) {
  const complaints = menu.filter((m) => !SERVICE_LABELS.includes(m.Prob_name));
  const services = menu.filter((m) => SERVICE_LABELS.includes(m.Prob_name));

  return (
    <>
      <section id="report-categories" className="mx-4 mt-6 scroll-mt-4">
        <h2 className="text-[15px] font-bold">แจ้งทุกข์-แจ้งเหตุ</h2>
        <p className="text-[11px] text-[#9590A8]">เลือกหมวดปัญหาที่ต้องการแจ้ง</p>
        {loading ? (
          <SkeletonGrid count={6} />
        ) : (
          <div className="mt-3 grid grid-cols-3 gap-3">
            {complaints.map((item, index) => (
              <CategoryCard key={item._id || index} item={item} onSelect={onSelect} festive={festive} />
            ))}
          </div>
        )}
      </section>

      {(loading || services.length > 0) && (
        <section className="mx-4 mt-6">
          <h2 className="text-[15px] font-bold">บริการ</h2>
          <p className="text-[11px] text-[#9590A8]">ลงทะเบียนและแบบสำรวจของเทศบาล</p>
          {loading ? (
            <SkeletonGrid count={2} />
          ) : (
            <div className="mt-3 grid grid-cols-3 gap-3">
              {services.map((item, index) => (
                <CategoryCard key={item._id || index} item={item} onSelect={onSelect} festive={festive} />
              ))}
            </div>
          )}
        </section>
      )}
    </>
  );
}
