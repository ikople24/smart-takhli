// components/citizen/festive/FestiveFall.tsx
// หิมะ/กระดาษสีโปรยทั้งจอ — ตรึงกับ viewport กว้างเท่าคอลัมน์ citizen, กดทะลุได้
import type { CSSProperties } from "react";
import type { FestiveTheme } from "@/lib/festive/theme";

const COUNT = 18;
const CONFETTI = ["#FFC53D", "#FF5C8A", "#17A2A2", "#A78BFA", "#FF9F45"];

// กระจายแบบคงที่ด้วยเลขจำนวนเต็ม (ไม่ใช้ Math.random/sin) — HTML จากเซิร์ฟเวอร์กับเบราว์เซอร์ต้องตรงกัน
const spread = (i: number, step: number, max: number) => (i * step) % max;

function pieceStyle(i: number, theme: FestiveTheme): CSSProperties {
  const size = 5 + spread(i, 3, 6);
  const duration = 9 + spread(i, 5, 9);
  const snow = theme === "christmas";
  return {
    left: `${spread(i, 37, 98)}%`,
    width: size,
    height: size,
    borderRadius: snow || i % 3 === 0 ? "50%" : 2,
    background: snow ? "#fff" : CONFETTI[i % 5],
    boxShadow: snow ? "0 0 3px rgba(80,110,165,.55)" : undefined,
    transform: `translateY(${spread(i, 41, 100)}vh)`,
    animation: `fx-fall ${duration}s -${spread(i, 7, duration)}s linear infinite`,
  };
}

export default function FestiveFall({ theme }: { theme: FestiveTheme }) {
  return (
    <div
      aria-hidden
      className="fx pointer-events-none fixed inset-y-0 left-1/2 z-[15] w-full max-w-[480px] -translate-x-1/2 overflow-hidden"
    >
      {Array.from({ length: COUNT }, (_, i) => (
        <span key={i} className="absolute top-0" style={pieceStyle(i, theme)} />
      ))}
    </div>
  );
}
