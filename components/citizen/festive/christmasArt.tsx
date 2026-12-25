// components/citizen/festive/christmasArt.tsx
// ภาพประกอบธีมคริสต์มาส (SVG ล้วน ไม่มี logic) — แบบต้นฉบับอยู่ในแคนวาส Claude Design
// keyframes "fx-*" อยู่ที่ styles/festive.css

/** ไฟราว/ธงราวพาดใต้แถบบน */
export function Garland() {
  return (
      <svg aria-hidden="true" viewBox="0 0 390 46" style={{ position: "absolute", zIndex: "4", top: "-4px", left: "0", width: "100%", height: "auto", display: "block" }}>
        <path d="M-4 4 Q46 34 97 6 Q146 36 195 6 Q244 36 293 6 Q344 34 394 4" fill="none" stroke="#14523F" strokeWidth="2.5" />
        <g style={{ animation: "fx-blink 1.8s infinite" }}>
          <ellipse cx="24" cy="24" rx="6" ry="8.5" fill="#FFC53D" />
          <ellipse cx="122" cy="25" rx="6" ry="8.5" fill="#2FA37C" />
          <ellipse cx="220" cy="25" rx="6" ry="8.5" fill="#FF6B81" />
          <ellipse cx="318" cy="25" rx="6" ry="8.5" fill="#FFC53D" />
        </g>
        <g style={{ animation: "fx-blink 1.8s .6s infinite" }}>
          <ellipse cx="50" cy="30" rx="6" ry="8.5" fill="#FF6B81" />
          <ellipse cx="147" cy="31" rx="6" ry="8.5" fill="#8B5CF6" />
          <ellipse cx="244" cy="31" rx="6" ry="8.5" fill="#FFC53D" />
          <ellipse cx="343" cy="30" rx="6" ry="8.5" fill="#2FA37C" />
        </g>
        <g style={{ animation: "fx-blink 1.8s 1.2s infinite" }}>
          <ellipse cx="76" cy="24" rx="6" ry="8.5" fill="#8B5CF6" />
          <ellipse cx="172" cy="25" rx="6" ry="8.5" fill="#FFC53D" />
          <ellipse cx="270" cy="25" rx="6" ry="8.5" fill="#2FA37C" />
          <ellipse cx="368" cy="24" rx="6" ry="8.5" fill="#FF6B81" />
        </g>
      </svg>
  );
}

/** พื้นหลังเมือง/เนินในการ์ดหัวเรื่อง */
export function Land() {
  return (
      <svg aria-hidden="true" viewBox="0 0 358 170" preserveAspectRatio="xMidYMax slice" style={{ position: "absolute", left: "0", bottom: "0", width: "100%", height: "170px" }}>
        <path d="M0 78 Q60 40 128 72 T262 62 T358 74 V170 H0Z" fill="#F4B9C4" />
        <path d="M0 104 Q80 70 168 98 T358 92 V170 H0Z" fill="#DCE8F6" />
        <g fill="#17705A">
          <path d="M34 40 L56 76 H12Z" />
          <path d="M34 58 L62 100 H6Z" />
        </g>
        <rect x="30" y="99" width="8" height="10" fill="#7A4A32" />
        <path d="M34 40 L43 55 Q38 51 34 56 Q30 51 25 55Z M34 58 L46 76 Q40 71 34 77 Q28 71 22 76Z" fill="#fff" />
        <g>
          <rect x="80" y="70" width="44" height="34" rx="3" fill="#FFF1DC" />
          <path d="M72 74 L102 46 L132 74Z" fill="#fff" />
          <rect x="112" y="46" width="8" height="16" fill="#A8324A" />
          <rect x="87" y="80" width="11" height="11" rx="2" fill="#FFC53D" style={{ animation: "fx-blink 4s infinite" }} />
          <rect x="104" y="80" width="12" height="24" rx="3" fill="#A8324A" />
        </g>
        <g fill="#1E8468">
          <path d="M160 52 L178 84 H142Z" />
          <path d="M160 68 L183 104 H137Z" />
        </g>
        <path d="M160 52 L168 66 Q164 62 160 67 Q156 62 152 66Z" fill="#fff" />
        <g fill="#FFC53D">
          <circle cx="153" cy="86" r="3" />
          <circle cx="167" cy="94" r="3" />
          <circle cx="24" cy="88" r="3.5" />
          <circle cx="42" cy="92" r="3.5" />
        </g>
        <path d="M160 41 l3 7 7 .6 -5.3 4.6 1.7 7 -6.4 -3.8 -6.4 3.8 1.7 -7 -5.3 -4.6 7 -.6Z" fill="#FFC53D" style={{ animation: "fx-blink 1.6s infinite" }} />
        <path d="M0 136 Q110 124 200 134 T358 130 V170 H0Z" fill="#fff" />
      </svg>
  );
}

/** ของที่รถลาก/ผูกมาด้วย */
export function Cargo() {
  return (
      <svg aria-hidden="true" viewBox="0 0 110 80" style={{ position: "absolute", left: "0", bottom: "21px", width: "100px", height: "73px", overflow: "visible", animation: "fx-bob .9s .2s ease-in-out infinite" }}>
        <rect x="22" y="24" width="26" height="28" rx="3" fill="#7C3AED" />
        <path d="M33 24h5v28h-5zM22 35h26v5H22z" fill="#FFC53D" />
        <rect x="48" y="32" width="24" height="20" rx="3" fill="#2FA37C" />
        <path d="M58 32h5v20h-5z" fill="#fff" />
        <path d="M60 32c-10-12-14 0 0 0 14 0 10-12 0 0" fill="none" stroke="#fff" strokeWidth="3" />
        <rect x="34" y="8" width="20" height="17" rx="3" fill="#FF8FA3" />
        <path d="M42 8h4v17h-4z" fill="#fff" />
        <path d="M10 44 Q8 34 14 34 Q18 34 18 44 H80 Q86 44 88 34 L92 36 Q90 64 76 64 H26 Q12 64 10 44Z" fill="#A81D37" />
        <path d="M12 74 H86 Q98 74 97 64 M30 64v10M70 64v10" fill="none" stroke="#E8A317" strokeWidth="4" strokeLinecap="round" />
        <path d="M90 52 H118" stroke="#7A4A32" strokeWidth="3" />
      </svg>
  );
}

/** ชุดแต่งรถขยะ วางทับ truck-yellow.png พอดี */
export function TruckCostume() {
  return (
      <svg aria-hidden="true" viewBox="0 0 200 200" style={{ position: "absolute", inset: "0", width: "112px", height: "112px", overflow: "visible" }}>
        <g fill="none" stroke="#7A4A32" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M146 66 Q140 40 124 30 M139 46 Q130 48 122 44 M133 37 Q134 28 130 20" />
          <path d="M160 66 Q168 40 184 32 M166 47 Q176 50 184 46 M174 38 Q174 28 180 20" />
        </g>
        <circle cx="102" cy="90" r="46" fill="none" stroke="#17705A" strokeWidth="12" />
        <circle cx="102" cy="90" r="46" fill="none" stroke="#2FA37C" strokeWidth="12" strokeDasharray="7 11" />
        <g fill="#FF5A72">
          <circle cx="62" cy="68" r="5" />
          <circle cx="142" cy="68" r="5" />
          <circle cx="66" cy="120" r="5" />
          <circle cx="138" cy="120" r="5" />
        </g>
        <path d="M102 138 L82 126 V150Z M102 138 L122 126 V150Z" fill="#E03450" />
        <circle cx="102" cy="138" r="6" fill="#B71E3A" />
        <g fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round">
          <path d="M80 86q6-8 12 0M112 86q6-8 12 0M92 99q10 11 20 0" />
        </g>
        <circle cx="78" cy="98" r="5" fill="#FF8FA3" />
        <circle cx="126" cy="98" r="5" fill="#FF8FA3" />
        <circle cx="197" cy="112" r="11" fill="#FF3B55" />
        <circle cx="193" cy="108" r="3.5" fill="#fff" />
      </svg>
  );
}

/** พื้นด้านหน้าสุดของฉาก */
export function Ground() {
  return (
      <svg aria-hidden="true" viewBox="0 0 358 34" preserveAspectRatio="none" style={{ position: "absolute", left: "0", bottom: "0", width: "100%", height: "26px" }}>
        <path d="M0 12 Q90 0 180 10 T358 8 V34 H0Z" fill="#EFF5FC" />
      </svg>
  );
}

/** ตัวเอกที่แตะแล้วกระโดด */
export function Mascot() {
  return (
      <svg aria-hidden="true" viewBox="0 0 110 138" style={{ display: "block", width: "108px", height: "136px", overflow: "visible" }}>
        <defs>
          <pattern id="pakhama" width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" fill="#fff" />
            <rect width="4" height="8" fill="#7C3AED" opacity=".65" />
            <rect width="8" height="4" fill="#7C3AED" opacity=".65" />
          </pattern>
        </defs>
        <ellipse cx="55" cy="132" rx="38" ry="5" fill="#C5D5E8" />
        <g style={{ transformOrigin: "26px 86px", animation: "fx-wave 1.1s ease-in-out infinite" }}>
          <path d="M26 86 L6 62 M12 69 L2 70 M12 69 L13 58" stroke="#7A4A32" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>
        <path d="M84 86 L104 74 M97 78 L106 82" stroke="#7A4A32" strokeWidth="4" strokeLinecap="round" fill="none" />
        <circle cx="55" cy="98" r="35" fill="#fff" />
        <path d="M84 79 A35 35 0 0 1 36 127 A40 40 0 0 0 84 79" fill="#DCE8F6" />
        <circle cx="55" cy="50" r="26" fill="#fff" />
        <circle cx="45" cy="47" r="3.6" fill="#2B2140" />
        <circle cx="65" cy="47" r="3.6" fill="#2B2140" />
        <path d="M47 60q8 7 16 0" fill="none" stroke="#2B2140" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M53 51 L72 56 L53 57Z" fill="#FF8A2B" />
        <circle cx="37" cy="56" r="4.5" fill="#FFB3C0" />
        <circle cx="74" cy="59" r="3.5" fill="#FFB3C0" />
        <path d="M32 68 Q55 82 78 68 L80 77 Q55 92 30 77Z" fill="url(#pakhama)" stroke="#5B21B6" strokeWidth="1.2" />
        <path d="M66 78 L80 76 L84 108 L70 110Z" fill="url(#pakhama)" stroke="#5B21B6" strokeWidth="1.2" />
        <circle cx="50" cy="96" r="3" fill="#2B2140" />
        <circle cx="50" cy="110" r="3" fill="#2B2140" />
        <path d="M31 32 Q38 2 70 6 Q88 8 92 26 Q78 18 76 32Z" fill="#17705A" />
        <rect x="27" y="27" width="55" height="11" rx="5.5" fill="#fff" stroke="#DCE8F6" />
        <circle cx="93" cy="28" r="7" fill="#fff" stroke="#DCE8F6" />
      </svg>
  );
}

/** ของประดับมุมการ์ด PM2.5 */
export function EnvLeft() {
  return (
      <svg aria-hidden="true" viewBox="0 0 60 44" style={{ position: "absolute", left: "-7px", top: "-27px", width: "58px", height: "43px", transform: "rotate(-12deg)" }}>
        <path d="M8 32 Q14 4 38 6 Q54 8 54 26 Q46 16 44 32Z" fill="#D92F4B" />
        <rect x="3" y="28" width="46" height="11" rx="5.5" fill="#fff" stroke="#D3E0F0" strokeWidth="1.5" />
        <circle cx="54" cy="28" r="6" fill="#fff" stroke="#D3E0F0" strokeWidth="1.5" />
      </svg>
  );
}

/** ของประดับมุมการ์ดน้ำประปา */
export function EnvRight() {
  return (
      <svg aria-hidden="true" viewBox="0 0 64 34" style={{ position: "absolute", right: "14px", top: "-20px", width: "60px", height: "32px" }}>
        <path d="M32 28 Q12 34 6 18 Q22 12 32 28Z M32 28 Q52 34 58 18 Q42 12 32 28Z" fill="#17705A" />
        <path d="M32 28 L12 19 M32 28 L52 19" stroke="#2FA37C" strokeWidth="2" />
        <g fill="#E03450">
          <circle cx="27" cy="22" r="5" />
          <circle cx="37" cy="22" r="5" />
          <circle cx="32" cy="29" r="5" />
        </g>
      </svg>
  );
}

/** ขอบบนการ์ดรถขยะ */
export function GarbageTop() {
  return (
      <svg aria-hidden="true" viewBox="0 0 358 30" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: "28px" }}>
        <path d="M0 0 H358 V12 Q346 26 332 14 Q318 8 306 20 Q292 32 278 15 Q258 6 240 16 Q224 28 208 15 Q186 6 170 18 Q154 30 138 14 Q118 6 100 17 Q84 28 68 14 Q48 6 32 19 Q14 30 0 14Z" fill="#fff" />
      </svg>
  );
}

/** ของประดับปุ่มแจ้งเรื่อง */
export function CtaDeco() {
  return (
      <svg aria-hidden="true" viewBox="0 0 110 60" style={{ position: "absolute", right: "1px", top: "-36px", width: "110px", height: "60px", transformOrigin: "50% 70%", animation: "fx-swing 2.4s ease-in-out infinite" }}>
        <path d="M55 40 Q12 54 8 26 Q8 4 30 10 Q48 18 55 40Z M55 40 Q98 54 102 26 Q102 4 80 10 Q62 18 55 40Z" fill="#FFC53D" />
        <path d="M55 40 Q28 40 24 26 Q30 18 55 40Z M55 40 Q82 40 86 26 Q80 18 55 40Z" fill="#D98E04" />
        <rect x="44" y="28" width="22" height="22" rx="8" fill="#FFD977" />
      </svg>
  );
}

/** ฉากท้ายหน้า */
export function FooterScene() {
  return (
      <svg aria-hidden="true" viewBox="0 0 390 120" style={{ display: "block", width: "100%", height: "auto", marginTop: "18px" }}>
        <path d="M0 62 Q90 24 190 54 T390 40 V120 H0Z" fill="#CFDDEF" />
        <g fill="#17705A">
          <path d="M58 14 L78 46 H38Z" />
          <path d="M58 30 L84 70 H32Z" />
          <path d="M328 8 L346 38 H310Z" />
          <path d="M328 24 L352 62 H304Z" />
          <path d="M290 30 L306 62 H274Z" />
        </g>
        <path d="M58 14 L67 28 Q62 24 58 29 Q54 24 49 28Z M328 8 L336 22 Q332 18 328 23 Q324 18 320 22Z" fill="#fff" />
        <path d="M0 82 Q110 54 220 76 T390 66 V120 H0Z" fill="#fff" />
      </svg>
  );
}

/** หมวกบนปุ่มหน้าแรก */
export function NavHat() {
  return (
      <svg aria-hidden="true" viewBox="0 0 60 44" style={{ position: "absolute", right: "-14px", top: "-20px", width: "46px", height: "34px", transform: "rotate(18deg)" }}>
        <path d="M8 32 Q14 4 38 6 Q54 8 54 26 Q46 16 44 32Z" fill="#D92F4B" />
        <rect x="3" y="28" width="46" height="11" rx="5.5" fill="#fff" stroke="#D3E0F0" strokeWidth="1.5" />
        <circle cx="54" cy="28" r="6" fill="#fff" stroke="#D3E0F0" strokeWidth="1.5" />
      </svg>
  );
}

/** หมวกรถขยะในการ์ดตารางรถ (วางทับ TruckSprite) */
export function TruckHat() {
  return (
      <svg aria-hidden="true" viewBox="0 0 200 200" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", overflow: "visible" }}>
        <path d="M146 70 Q150 34 180 40 Q196 44 196 62 Q186 54 184 70Z" fill="#E03450" />
        <rect x="141" y="66" width="48" height="12" rx="6" fill="#fff" />
        <circle cx="197" cy="63" r="7" fill="#fff" />
      </svg>
  );
}
