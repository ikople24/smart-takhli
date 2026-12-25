// components/citizen/festive/FestiveWeek.tsx
// แถบ 7 วันในการ์ดรถขยะฉบับเทศกาล — ลูกบอลห้อย ลูกที่สว่างคือวันนี้ (0 = อาทิตย์)
const DAYS = ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"];

export default function FestiveWeek({ today }: { today: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 318 48" className="fx mx-5 mt-1 block w-[calc(100%-2.5rem)]">
      <path d="M0 5H318" stroke="#7FCDB2" strokeWidth="2" />
      {DAYS.map((label, i) => {
        const x = 22 + i * 45.7;
        const on = i === today;
        return (
          <g key={label}>
            <path d={`M${x} 5v10`} stroke="#7FCDB2" strokeWidth="1.5" />
            {on && <circle cx={x} cy="27" r="20" fill="#FFC53D" opacity=".35" style={{ animation: "fx-blink 1.6s infinite" }} />}
            <circle cx={x} cy={on ? 27 : 26} r={on ? 16 : 12} fill={on ? "#FFC53D" : "#2E7D66"} />
            <text x={x} y={on ? 32 : 30} fontSize={on ? 15 : 12} fontWeight="700" textAnchor="middle" fill={on ? "#3B2600" : "#fff"}>
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
