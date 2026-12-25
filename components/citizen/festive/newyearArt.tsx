// components/citizen/festive/newyearArt.tsx
// ภาพประกอบธีมปีใหม่ (SVG ล้วน ไม่มี logic) — แบบต้นฉบับอยู่ในแคนวาส Claude Design
// keyframes "fx-*" อยู่ที่ styles/festive.css

/** ไฟราว/ธงราวพาดใต้แถบบน */
export function Garland() {
  return (
      <svg aria-hidden="true" viewBox="0 0 390 46" style={{ position: "absolute", zIndex: "4", top: "-4px", left: "0", width: "100%", height: "auto", display: "block" }}>
        <path d="M0 4 L6 9.5 L12 14.4 L18 18.5 L24 21.8 L30 24.4 L36 26.4 L42 27.5 L48 28.0 L54 27.7 L60 26.7 L66 25.0 L72 22.5 L78 19.4 L84 15.5 L90 10.8 L96 5.5 L102 8.2 L108 13.2 L114 17.5 L120 21.0 L126 23.9 L132 25.9 L138 27.3 L144 27.9 L150 27.9 L156 27.0 L162 25.5 L168 23.2 L174 20.2 L180 16.5 L186 12.0 L192 6.9 L198 6.9 L204 12.0 L210 16.5 L216 20.2 L222 23.2 L228 25.5 L234 27.0 L240 27.9 L246 27.9 L252 27.3 L258 25.9 L264 23.9 L270 21.0 L276 17.5 L282 13.2 L288 8.2 L294 5.5 L300 10.8 L306 15.5 L312 19.4 L318 22.5 L324 25.0 L330 26.7 L336 27.7 L342 28.0 L348 27.5 L354 26.4 L360 24.4 L366 21.8 L372 18.5 L378 14.4 L384 9.5 L390 4.0" fill="none" stroke="#5B21B6" strokeWidth="2.5" />
        <path d="M3.0 6.9 L21.0 20.2 L12.0 33.4Z" fill="#FF5C8A" />
        <path d="M27.6 23.5 L45.6 27.9 L36.6 45.5Z" fill="#FFC53D" />
        <path d="M52.2 27.9 L70.2 23.4 L61.2 45.4Z" fill="#17A2A2" />
        <path d="M76.8 20.1 L94.8 6.6 L85.8 33.1Z" fill="#8B5CF6" />
        <path d="M101.4 7.7 L119.4 20.7 L110.4 34.0Z" fill="#FF5C8A" />
        <path d="M126.0 23.9 L144.0 27.9 L135.0 45.7Z" fill="#FFC53D" />
        <path d="M150.6 27.8 L168.6 23.0 L159.6 45.2Z" fill="#17A2A2" />
        <path d="M175.2 19.5 L193.2 5.7 L184.2 32.5Z" fill="#8B5CF6" />
        <path d="M199.8 8.5 L217.8 21.2 L208.8 34.7Z" fill="#FF5C8A" />
        <path d="M224.4 24.2 L242.4 28.0 L233.4 45.9Z" fill="#FFC53D" />
        <path d="M249.0 27.7 L267.0 22.5 L258.0 44.9Z" fill="#17A2A2" />
        <path d="M273.6 19.0 L291.6 4.9 L282.6 31.8Z" fill="#8B5CF6" />
        <path d="M298.2 9.3 L316.2 21.7 L307.2 35.3Z" fill="#FF5C8A" />
        <path d="M322.8 24.6 L340.8 28.0 L331.8 46.1Z" fill="#FFC53D" />
        <path d="M347.4 27.6 L365.4 22.1 L356.4 44.7Z" fill="#17A2A2" />
        <path d="M372.0 18.5 L390.0 4.0 L381.0 31.0Z" fill="#8B5CF6" />
      </svg>
  );
}

/** ดาว พลุ โคมลอย */
export function Sky() {
  return (
      <svg aria-hidden="true" viewBox="0 0 358 318" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: "0", width: "100%", height: "100%" }}>
        <g fill="#fff">
          <circle cx="24" cy="150" r="1.5" />
          <circle cx="196" cy="44" r="1.5" />
          <circle cx="226" cy="138" r="1.8" />
          <circle cx="338" cy="142" r="1.5" />
          <circle cx="140" cy="86" r="1.2" />
        </g>
        <g style={{ transformOrigin: "292px 84px", animation: "fx-boom 3.2s -1.6s ease-out infinite" }}>
          <circle cx="292" cy="84" r="44.0" fill="none" stroke="#FFC53D" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="0 23.038" />
          <circle cx="292" cy="84" r="29.0" fill="none" stroke="#FF7FA5" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="0 18.246" />
          <circle cx="292" cy="84" r="14.5" fill="none" stroke="#FFC53D" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="0 15.205" />
        </g>
        <g style={{ transformOrigin: "232px 46px", animation: "fx-boom 2.7s -0.6s ease-out infinite" }}>
          <circle cx="232" cy="46" r="24.0" fill="none" stroke="#5FD9D0" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="0 12.566" />
          <circle cx="232" cy="46" r="15.8" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="0 9.953" />
          <circle cx="232" cy="46" r="7.9" fill="none" stroke="#5FD9D0" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="0 8.294" />
        </g>
        <g style={{ transformOrigin: "330px 150px", animation: "fx-boom 3.6s -2.3s ease-out infinite" }}>
          <circle cx="330" cy="150" r="24.0" fill="none" stroke="#FF7FA5" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="0 12.566" />
          <circle cx="330" cy="150" r="15.8" fill="none" stroke="#FFC53D" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="0 9.953" />
          <circle cx="330" cy="150" r="7.9" fill="none" stroke="#FF7FA5" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="0 8.294" />
        </g>
        <g style={{ transformOrigin: "236px 168px", animation: "fx-boom 3s -1.2s ease-out infinite" }}>
          <circle cx="236" cy="168" r="20.0" fill="none" stroke="#B79CFF" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="0 10.472" />
          <circle cx="236" cy="168" r="13.2" fill="none" stroke="#5FD9D0" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="0 8.294" />
          <circle cx="236" cy="168" r="6.6" fill="none" stroke="#B79CFF" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="0 6.912" />
        </g>
        <g style={{ animation: "fx-rise 15s -6s linear infinite" }}>
          <g transform="translate(226 150) scale(0.8)">
            <path d="M-11 -14 Q0 -22 11 -14 L8 12 H-8Z" fill="#FFB347" />
            <path d="M-6 -12 Q0 -16 6 -12 L4 12 H-4Z" fill="#FFD977" />
            <ellipse cx="0" cy="13" rx="8" ry="3" fill="#FF7A45" />
          </g>
        </g>
        <g style={{ animation: "fx-rise 19s -13s linear infinite" }}>
          <g transform="translate(256 190) scale(0.6)">
            <path d="M-11 -14 Q0 -22 11 -14 L8 12 H-8Z" fill="#FFB347" />
            <path d="M-6 -12 Q0 -16 6 -12 L4 12 H-4Z" fill="#FFD977" />
            <ellipse cx="0" cy="13" rx="8" ry="3" fill="#FF7A45" />
          </g>
        </g>
        <g style={{ animation: "fx-rise 17s -3s linear infinite" }}>
          <g transform="translate(20 170) scale(0.55)">
            <path d="M-11 -14 Q0 -22 11 -14 L8 12 H-8Z" fill="#FFB347" />
            <path d="M-6 -12 Q0 -16 6 -12 L4 12 H-4Z" fill="#FFD977" />
            <ellipse cx="0" cy="13" rx="8" ry="3" fill="#FF7A45" />
          </g>
        </g>
      </svg>
  );
}

/** เลข 2570 — เลข 0 ตัวท้ายเป็นนาฬิกาเที่ยงคืน */
export function YearDigits() {
  return (
      <svg role="img" aria-label="2570" viewBox="0 0 204 78" style={{ position: "relative", zIndex: "2", display: "block", width: "188px", height: "72px", margin: "2px 0 0 16px", overflow: "visible" }}>
        <g style={{ animation: "fx-float 2.8s 0s ease-in-out infinite", transformOrigin: "26px 40px" }}>
          <text x="26" y="62" fontSize="76" fontWeight="700" textAnchor="middle" fill="#FFC53D" fontFamily="Anuphan, sans-serif">
            2
          </text>
        </g>
        <g style={{ animation: "fx-float 2.8s -0.7s ease-in-out infinite", transformOrigin: "74px 40px" }}>
          <text x="74" y="62" fontSize="76" fontWeight="700" textAnchor="middle" fill="#FF7FA5" fontFamily="Anuphan, sans-serif">
            5
          </text>
        </g>
        <g style={{ animation: "fx-float 2.8s -1.4s ease-in-out infinite", transformOrigin: "122px 40px" }}>
          <text x="122" y="62" fontSize="76" fontWeight="700" textAnchor="middle" fill="#5FD9D0" fontFamily="Anuphan, sans-serif">
            7
          </text>
        </g>
        <g style={{ animation: "fx-float 2.8s -2.1s ease-in-out infinite", transformOrigin: "172px 40px" }}>
          <ellipse cx="172" cy="36" rx="22" ry="26" fill="#1C1445" stroke="#B79CFF" strokeWidth="10" />
          <path d="M172 38 V20 M172 38 L169 26" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      </svg>
  );
}

/** พื้นหลังเมือง/เนินในการ์ดหัวเรื่อง */
export function Land() {
  return (
      <svg aria-hidden="true" viewBox="0 0 358 170" preserveAspectRatio="xMidYMax slice" style={{ position: "absolute", left: "0", bottom: "0", width: "100%", height: "170px" }}>
        <path d="M0 104 Q90 84 180 102 T358 92 V170 H0Z" fill="#33267A" />
        <path d="M10 82h34v50H10z M58 74h34v60H58z M124 86h38v50h-38z M186 80h36v54h-36z" fill="#4A389E" />
        <path d="M4 84 L27 66 L50 84Z M118 88 L143 70 L168 88Z" fill="#5E49BD" />
        <rect x="18" y="90" width="6" height="7" rx="1" fill="#FFC53D" style={{ animation: "fx-blink 4.8s infinite" }} />
        <rect x="30" y="90" width="6" height="7" rx="1" fill="#FFC53D" style={{ animation: "fx-blink 3.0s infinite" }} />
        <rect x="18" y="103" width="6" height="7" rx="1" fill="#FFC53D" style={{ animation: "fx-blink 4.8s infinite" }} />
        <rect x="66" y="82" width="6" height="7" rx="1" fill="#FFC53D" style={{ animation: "fx-blink 3.6s infinite" }} />
        <rect x="66" y="96" width="6" height="7" rx="1" fill="#FFC53D" style={{ animation: "fx-blink 3.6s infinite" }} />
        <rect x="78" y="96" width="6" height="7" rx="1" fill="#FFC53D" style={{ animation: "fx-blink 4.8s infinite" }} />
        <rect x="134" y="94" width="6" height="7" rx="1" fill="#FFC53D" style={{ animation: "fx-blink 5.4s infinite" }} />
        <rect x="146" y="94" width="6" height="7" rx="1" fill="#FFC53D" style={{ animation: "fx-blink 3.6s infinite" }} />
        <rect x="134" y="107" width="6" height="7" rx="1" fill="#FFC53D" style={{ animation: "fx-blink 5.4s infinite" }} />
        <rect x="196" y="88" width="6" height="7" rx="1" fill="#FFC53D" style={{ animation: "fx-blink 3.6s infinite" }} />
        <rect x="208" y="101" width="6" height="7" rx="1" fill="#FFC53D" style={{ animation: "fx-blink 4.8s infinite" }} />
        <rect x="196" y="101" width="6" height="7" rx="1" fill="#FFC53D" style={{ animation: "fx-blink 3.6s infinite" }} />
        <path d="M0 128 Q110 118 200 128 T358 124 V170 H0Z" fill="#5E49BD" />
      </svg>
  );
}

/** ของที่รถลาก/ผูกมาด้วย */
export function Cargo() {
  return (
      <svg aria-hidden="true" viewBox="0 0 90 110" style={{ position: "absolute", left: "72px", bottom: "62px", width: "50px", height: "62px", overflow: "visible", transformOrigin: "80% 100%", animation: "fx-swing 1.6s ease-in-out infinite" }}>
        <path d="M72 104 Q40 80 20 46 M72 104 Q58 70 48 30 M72 104 Q74 70 76 44" fill="none" stroke="#fff" strokeWidth="1.5" />
        <ellipse cx="18" cy="34" rx="14" ry="17" fill="#FF5C8A" />
        <ellipse cx="46" cy="17" rx="14" ry="17" fill="#FFC53D" />
        <ellipse cx="77" cy="30" rx="14" ry="17" fill="#5FD9D0" />
        <g fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".75">
          <path d="M10 31q2-8 7-9M38 14q2-8 7-9M69 27q2-8 7-9" />
        </g>
      </svg>
  );
}

/** ชุดแต่งรถขยะ วางทับ truck-yellow.png พอดี */
export function TruckCostume() {
  return (
      <svg aria-hidden="true" viewBox="0 0 200 200" style={{ position: "absolute", inset: "0", width: "112px", height: "112px", overflow: "visible" }}>
        <g transform="translate(116 -8) scale(1.7) rotate(8 30 40)">
          <path d="M30 3 L50 42 Q30 49 10 42Z" fill="#8B5CF6" />
          <path d="M23 17 L40 23 L44 31 L18 26Z" fill="#FFC53D" />
          <circle cx="24" cy="36" r="3.5" fill="#FFC53D" />
          <circle cx="38" cy="39" r="3.5" fill="#FFC53D" />
          <circle cx="30" cy="5" r="6.5" fill="#FF5C8A" />
        </g>
        <circle cx="102" cy="90" r="46" fill="none" stroke="#FF5C8A" strokeWidth="10" />
        <circle cx="102" cy="90" r="46" fill="none" stroke="#fff" strokeWidth="7" strokeDasharray="0 18.06" strokeLinecap="round" />
        <g fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round">
          <path d="M80 86q6-8 12 0M112 86q6-8 12 0M92 99q10 11 20 0" />
        </g>
        <circle cx="78" cy="98" r="5" fill="#FF8FA3" />
        <circle cx="126" cy="98" r="5" fill="#FF8FA3" />
      </svg>
  );
}

/** พื้นด้านหน้าสุดของฉาก */
export function Ground() {
  return (
      <svg aria-hidden="true" viewBox="0 0 358 34" preserveAspectRatio="none" style={{ position: "absolute", left: "0", bottom: "0", width: "100%", height: "26px" }}>
        <path d="M0 12 Q90 0 180 10 T358 8 V34 H0Z" fill="#7762D6" />
      </svg>
  );
}

/** ตัวเอกที่แตะแล้วกระโดด */
export function Mascot() {
  return (
      <svg aria-hidden="true" viewBox="0 0 110 138" style={{ display: "block", width: "108px", height: "136px", overflow: "visible" }}>
        <defs>
          <pattern id="pakhama2" width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" fill="#fff" />
            <rect width="4" height="8" fill="#E11D62" opacity=".65" />
            <rect width="8" height="4" fill="#E11D62" opacity=".65" />
          </pattern>
        </defs>
        <ellipse cx="55" cy="133" rx="36" ry="4.5" fill="#4A389E" />
        <g fill="#6B5A8E">
          <rect x="37" y="116" width="11" height="17" rx="5" />
          <rect x="61" y="116" width="11" height="17" rx="5" />
        </g>
        <g style={{ transformOrigin: "30px 94px", animation: "fx-wave 1.1s ease-in-out infinite" }}>
          <path d="M32 94 L12 78" stroke="#fff" strokeWidth="11" strokeLinecap="round" />
          <path d="M10 76 L3 56" stroke="#D9D0F3" strokeWidth="2.5" strokeLinecap="round" />
          <g style={{ transformOrigin: "2px 52px", animation: "fx-blink .5s infinite" }} stroke="#FFC53D" strokeWidth="2.5" strokeLinecap="round">
            <path d="M2 46V37M2 58v6M-4 52h-9M8 52h9M-2 48l-6-6M6 48l6-6M-2 56l-6 6M6 56l6 6" />
          </g>
          <circle cx="2" cy="52" r="3.5" fill="#fff" />
        </g>
        <g fill="#fff">
          <circle cx="38" cy="96" r="16" />
          <circle cx="72" cy="96" r="16" />
          <circle cx="42" cy="111" r="14" />
          <circle cx="68" cy="111" r="14" />
          <circle cx="55" cy="100" r="25" />
        </g>
        <path d="M44 98q5 5 10 0M58 108q5 5 10 0M40 111q5 5 10 0" fill="none" stroke="#D9D0F3" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M80 92 L96 102" stroke="#fff" strokeWidth="11" strokeLinecap="round" />
        <path d="M33 38 Q10 34 12 52 Q14 60 23 56" fill="none" stroke="#E0A84A" strokeWidth="7" strokeLinecap="round" />
        <path d="M77 38 Q100 34 98 52 Q96 60 87 56" fill="none" stroke="#E0A84A" strokeWidth="7" strokeLinecap="round" />
        <path d="M34 52 Q16 58 18 70 Q30 72 38 60Z M76 52 Q94 58 92 70 Q80 72 72 60Z" fill="#fff" />
        <path d="M31 57 Q22 61 23 66 Q29 66 34 60Z M79 57 Q88 61 87 66 Q81 66 76 60Z" fill="#FFB3C6" />
        <path d="M50 78 Q55 96 60 78Z" fill="#fff" stroke="#D9D0F3" strokeWidth="1.5" />
        <path d="M31 52 Q31 30 55 30 Q79 30 79 52 Q79 82 55 82 Q31 82 31 52Z" fill="#FFF3EA" />
        <g fill="#fff">
          <circle cx="42" cy="34" r="8" />
          <circle cx="55" cy="31" r="10" />
          <circle cx="68" cy="34" r="8" />
        </g>
        <circle cx="44" cy="54" r="4" fill="#2B2140" />
        <circle cx="66" cy="54" r="4" fill="#2B2140" />
        <circle cx="45.5" cy="52.5" r="1.3" fill="#fff" />
        <circle cx="67.5" cy="52.5" r="1.3" fill="#fff" />
        <circle cx="38" cy="63" r="4.5" fill="#FFB3C6" />
        <circle cx="72" cy="63" r="4.5" fill="#FFB3C6" />
        <path d="M51 64 H59 L55 68Z" fill="#D9668A" />
        <path d="M55 68 Q50 75 46 70 M55 68 Q60 75 64 70" fill="none" stroke="#2B2140" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M34 80 Q55 92 76 80 L78 88 Q55 101 32 88Z" fill="url(#pakhama2)" stroke="#A3154A" strokeWidth="1.2" />
        <path d="M64 88 L77 86 L80 112 L67 114Z" fill="url(#pakhama2)" stroke="#A3154A" strokeWidth="1.2" />
        <g transform="translate(27 -16) scale(.95)">
          <path d="M30 3 L50 42 Q30 49 10 42Z" fill="#8B5CF6" />
          <path d="M23 17 L40 23 L44 31 L18 26Z" fill="#FFC53D" />
          <circle cx="24" cy="36" r="3.5" fill="#FFC53D" />
          <circle cx="38" cy="39" r="3.5" fill="#FFC53D" />
          <circle cx="30" cy="5" r="6.5" fill="#FF5C8A" />
        </g>
      </svg>
  );
}

/** ของประดับมุมการ์ด PM2.5 */
export function EnvLeft() {
  return (
      <svg aria-hidden="true" viewBox="0 0 60 50" style={{ position: "absolute", left: "-6px", top: "-36px", width: "54px", height: "45px", transform: "rotate(-14deg)" }}>
        <path d="M30 3 L50 42 Q30 49 10 42Z" fill="#FF5C8A" />
        <path d="M23 17 L40 23 L44 31 L18 26Z" fill="#fff" />
        <circle cx="24" cy="36" r="3.5" fill="#fff" />
        <circle cx="38" cy="39" r="3.5" fill="#fff" />
        <circle cx="30" cy="5" r="6.5" fill="#FFC53D" />
      </svg>
  );
}

/** ของประดับมุมการ์ดน้ำประปา */
export function EnvRight() {
  return (
      <svg aria-hidden="true" viewBox="0 0 60 50" style={{ position: "absolute", right: "10px", top: "-36px", width: "50px", height: "42px", overflow: "visible", transformOrigin: "50% 100%", animation: "fx-swing 2.6s ease-in-out infinite" }}>
        <path d="M18 26L30 48M42 24L30 48" stroke="#8B7BB8" strokeWidth="1.5" />
        <ellipse cx="17" cy="15" rx="11" ry="14" fill="#17A2A2" />
        <ellipse cx="42" cy="13" rx="11" ry="14" fill="#FFC53D" />
        <path d="M11 13q1-6 5-7M36 11q1-6 5-7" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
  );
}

/** ขอบบนการ์ดรถขยะ */
export function GarbageTop() {
  return (
      <svg aria-hidden="true" viewBox="0 0 358 30" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: "28px" }}>
        <path d="M1.0 0 h20 l-10 17Z" fill="#FFC53D" />
        <path d="M23.4 0 h20 l-10 17Z" fill="#FF7FA5" />
        <path d="M45.8 0 h20 l-10 17Z" fill="#fff" />
        <path d="M68.2 0 h20 l-10 17Z" fill="#5FD9D0" />
        <path d="M90.6 0 h20 l-10 17Z" fill="#FFC53D" />
        <path d="M113.0 0 h20 l-10 17Z" fill="#FF7FA5" />
        <path d="M135.4 0 h20 l-10 17Z" fill="#fff" />
        <path d="M157.8 0 h20 l-10 17Z" fill="#5FD9D0" />
        <path d="M180.2 0 h20 l-10 17Z" fill="#FFC53D" />
        <path d="M202.6 0 h20 l-10 17Z" fill="#FF7FA5" />
        <path d="M225.0 0 h20 l-10 17Z" fill="#fff" />
        <path d="M247.4 0 h20 l-10 17Z" fill="#5FD9D0" />
        <path d="M269.8 0 h20 l-10 17Z" fill="#FFC53D" />
        <path d="M292.2 0 h20 l-10 17Z" fill="#FF7FA5" />
        <path d="M314.6 0 h20 l-10 17Z" fill="#fff" />
        <path d="M337.0 0 h20 l-10 17Z" fill="#5FD9D0" />
      </svg>
  );
}

/** ของประดับปุ่มแจ้งเรื่อง */
export function CtaDeco() {
  return (
      <svg aria-hidden="true" viewBox="0 0 110 130" style={{ position: "absolute", right: "2px", bottom: "6px", width: "112px", height: "132px", overflow: "visible", transformOrigin: "80% 100%", animation: "fx-swing 1.8s ease-in-out infinite" }}>
        <path d="M94 122 L38 88 L70 58Z" fill="#FFC53D" />
        <path d="M84 116 L56 99 L77 78 L82 90Z" fill="#FF5C8A" />
        <ellipse cx="54" cy="73" rx="22" ry="9" transform="rotate(-43 54 73)" fill="#D98E04" />
        <path d="M50 66 Q34 52 46 38 Q56 26 42 14 M58 62 Q76 48 66 32 M42 74 Q22 74 16 60" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
        <g style={{ animation: "fx-blink 1.1s infinite" }}>
          <circle cx="24" cy="40" r="5" fill="#5FD9D0" />
          <rect x="62" y="8" width="9" height="9" rx="2" fill="#FF7FA5" />
          <circle cx="88" cy="36" r="4" fill="#FFC53D" />
        </g>
        <g style={{ animation: "fx-blink 1.1s .5s infinite" }}>
          <rect x="8" y="78" width="8" height="8" rx="2" fill="#FFC53D" />
          <circle cx="28" cy="20" r="4" fill="#FF7FA5" />
          <circle cx="86" cy="60" r="4.5" fill="#5FD9D0" />
        </g>
      </svg>
  );
}

/** ฉากท้ายหน้า */
export function FooterScene() {
  return (
      <svg aria-hidden="true" viewBox="0 0 390 120" style={{ display: "block", width: "100%", height: "auto", marginTop: "18px" }}>
        <path d="M0 62 Q90 24 190 54 T390 40 V120 H0Z" fill="#D5CAF5" />
        <g style={{ animation: "fx-rise 16s -7s linear infinite" }}>
          <g transform="translate(70 40) scale(0.9)">
            <path d="M-11 -14 Q0 -22 11 -14 L8 12 H-8Z" fill="#FFB347" />
            <path d="M-6 -12 Q0 -16 6 -12 L4 12 H-4Z" fill="#FFD977" />
            <ellipse cx="0" cy="13" rx="8" ry="3" fill="#FF7A45" />
          </g>
        </g>
        <g style={{ animation: "fx-rise 20s -9s linear infinite" }}>
          <g transform="translate(196 30) scale(0.7)">
            <path d="M-11 -14 Q0 -22 11 -14 L8 12 H-8Z" fill="#FFB347" />
            <path d="M-6 -12 Q0 -16 6 -12 L4 12 H-4Z" fill="#FFD977" />
            <ellipse cx="0" cy="13" rx="8" ry="3" fill="#FF7A45" />
          </g>
        </g>
        <g style={{ animation: "fx-rise 14s -8s linear infinite" }}>
          <g transform="translate(322 44) scale(1)">
            <path d="M-11 -14 Q0 -22 11 -14 L8 12 H-8Z" fill="#FFB347" />
            <path d="M-6 -12 Q0 -16 6 -12 L4 12 H-4Z" fill="#FFD977" />
            <ellipse cx="0" cy="13" rx="8" ry="3" fill="#FF7A45" />
          </g>
        </g>
        <path d="M40 60h34v40H40z M92 52h30v50H92z M280 54h36v46h-36z M330 62h30v40h-30z" fill="#8B78D8" />
        <path d="M34 62L57 44L80 62Z M274 56L298 36L322 56Z" fill="#6D57C4" />
        <g fill="#FFD977">
          <path d="M48 70h7v8h-7zM60 70h7v8h-7zM100 62h7v8h-7zM100 76h7v8h-7zM290 64h7v8h-7zM302 64h7v8h-7zM340 72h7v8h-7z" />
        </g>
        <path d="M0 88 Q110 70 220 84 T390 78 V120 H0Z" fill="#fff" />
      </svg>
  );
}

/** หมวกบนปุ่มหน้าแรก */
export function NavHat() {
  return (
      <svg aria-hidden="true" viewBox="0 0 60 50" style={{ position: "absolute", right: "-14px", top: "-28px", width: "44px", height: "37px", transform: "rotate(20deg)" }}>
        <path d="M30 3 L50 42 Q30 49 10 42Z" fill="#FF5C8A" />
        <path d="M23 17 L40 23 L44 31 L18 26Z" fill="#fff" />
        <circle cx="24" cy="36" r="3.5" fill="#fff" />
        <circle cx="38" cy="39" r="3.5" fill="#fff" />
        <circle cx="30" cy="5" r="6.5" fill="#FFC53D" />
      </svg>
  );
}

/** หมวกรถขยะในการ์ดตารางรถ (วางทับ TruckSprite) */
export function TruckHat() {
  return (
      <svg aria-hidden="true" viewBox="0 0 200 200" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", overflow: "visible" }}>
        <g transform="translate(118 0) scale(1.6) rotate(8 30 40)">
          <path d="M30 3 L50 42 Q30 49 10 42Z" fill="#FF5C8A" />
          <path d="M23 17 L40 23 L44 31 L18 26Z" fill="#fff" />
          <circle cx="24" cy="36" r="3.5" fill="#fff" />
          <circle cx="38" cy="39" r="3.5" fill="#fff" />
          <circle cx="30" cy="5" r="6.5" fill="#FFC53D" />
        </g>
      </svg>
  );
}
