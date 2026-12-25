// components/citizen/festive/FestiveHero.tsx
// การ์ดหัวหน้าแรกช่วงเทศกาล (แทน HeaderCard) — แตะตัวเอกแล้วกระโดด + กระดาษสีกระจาย
import { useState, type CSSProperties } from "react";
import Image from "next/image";
import type { FestiveTheme } from "@/lib/festive/theme";
import { sriracha } from "../fonts";
import { festiveArt } from "./art";
import { Sky, YearDigits } from "./newyearArt";

const COPY = {
  christmas: { greeting: "สุขสันต์วันคริสต์มาส", mascot: "แตะตุ๊กตาหิมะให้กระโดด", card: "bg-[#CB2843] shadow-[0_14px_28px_rgba(160,30,55,.26)]" },
  newyear: { greeting: "สวัสดีปีใหม่", mascot: "แตะน้องแพะให้กระโดดฉลองปีใหม่", card: "bg-[#1C1445] shadow-[0_14px_28px_rgba(28,20,69,.32)]" },
} as const;

const TONES = ["#FFC53D", "#FFFFFF", "#2FA37C", "#FF8FA3", "#A78BFA"];

/** ชิ้นกระดาษสีชิ้นที่ i — กระจายเป็นครึ่งวงกลมด้านบน */
function burstStyle(i: number): CSSProperties {
  const angle = Math.PI * (1.02 + 0.96 * (i / 17));
  const reach = 60 + ((i * 37) % 70);
  return {
    background: TONES[i % 5],
    borderRadius: i % 3 ? "50%" : 2,
    animation: "fx-pop .95s ease-out",
    "--dx": `${Math.round(Math.cos(angle) * reach)}px`,
    "--dy": `${Math.round(Math.sin(angle) * reach)}px`,
  } as CSSProperties;
}

export default function FestiveHero({ theme }: { theme: FestiveTheme }) {
  const [pokes, setPokes] = useState(0);
  const { Land, Cargo, TruckCostume, Ground, Mascot } = festiveArt[theme];
  const copy = COPY[theme];

  return (
    <section className={`fx relative mx-4 mt-3.5 h-[318px] overflow-hidden rounded-[26px] ${copy.card}`}>
      {theme === "christmas" ? (
        <div className="absolute -right-10 top-14 h-[230px] w-[230px] rounded-full bg-[#D93D56]" />
      ) : (
        <Sky />
      )}

      <div className="relative z-[2] flex items-center gap-3 px-5 pt-[34px]">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white">
          <Image src="/logoTK.png" alt="ตราเทศบาลเมืองตาคลี" width={40} height={40} className="h-10 w-10 object-contain" />
        </div>
        <div>
          <div className="text-base font-semibold leading-tight text-white">เทศบาลเมืองตาคลี</div>
          <div className="text-[11px] font-medium tracking-[2px] text-white">SMART TAKHLI</div>
        </div>
      </div>
      <div
        className={`${sriracha.className} relative z-[2] mx-5 mt-2 whitespace-nowrap text-[34px] leading-[1.45] text-white`}
        style={{ animation: "fx-write 1.8s .3s cubic-bezier(.4,0,.3,1) both" }}
      >
        {copy.greeting}
      </div>
      {theme === "newyear" && <YearDigits />}

      <Land />
      <div
        aria-hidden
        className="absolute -bottom-px left-[76px] h-[112px] w-[210px]"
        style={{ animation: "fx-drive 11s -4.6s linear infinite" }}
      >
        <Cargo />
        <div className="absolute bottom-0 left-[98px] h-[112px] w-[112px]" style={{ animation: "fx-bob .7s ease-in-out infinite" }}>
          <Image src="/garbage/truck-yellow.png" alt="" width={112} height={112} className="max-w-none" />
          <TruckCostume />
        </div>
      </div>
      <Ground />

      <button
        type="button"
        onClick={() => setPokes((n) => n + 1)}
        aria-label={copy.mascot}
        className="absolute bottom-1.5 right-2 z-[3] h-[136px] w-[108px]"
      >
        {/* key เปลี่ยนทุกครั้งที่แตะ = mount ใหม่ ให้ animation เล่นซ้ำ */}
        <span
          key={`hop-${pokes}`}
          className="block origin-bottom"
          style={pokes ? { animation: "fx-hop .7s ease-out" } : undefined}
        >
          <Mascot />
        </span>
        {pokes > 0 && (
          <span key={`burst-${pokes}`} aria-hidden>
            {Array.from({ length: 18 }, (_, i) => (
              <span key={i} className="absolute left-[50px] top-[50px] h-2.5 w-2.5 opacity-0" style={burstStyle(i)} />
            ))}
          </span>
        )}
      </button>
    </section>
  );
}
