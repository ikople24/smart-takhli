# ธีมเทศกาลหน้าแรก (festive)

ตกแต่งหน้า `/` ตามช่วงวันที่ (เวลาไทย) โดยไม่แตะข้อมูลหรือ API ใด ๆ

| ธีม | ช่วงวันที่ |
|---|---|
| คริสต์มาส | 25–30 ธ.ค. 2569 |
| ปีใหม่ 2570 | 31 ธ.ค. 2569 – 3 ม.ค. 2570 |

- **เปลี่ยนช่วงวัน:** `FESTIVE_PERIODS` ใน `lib/festive/theme.ts` ที่เดียว (มีเทสต์ใน `lib/festive/__tests__/`)
- **ดูล่วงหน้า:** `/?festive=christmas`, `/?festive=newyear`, `/?festive=off`
- **ใช้ซ้ำปีหน้า:** ต้องแก้ช่วงปี และภาพธีมปีใหม่ (`YearDigits` เลข 2570, `Mascot` แพะปีมะแม) ใน `newyearArt.tsx`

## โครงสร้าง

- `components/citizen/festive/` — `FestiveHero` (แทน `HeaderCard`), `FestiveFall` (หิมะ/กระดาษสี), `FestiveWeek` (แถบ 7 วันในการ์ดรถขยะ), `christmasArt` / `newyearArt` (SVG ล้วน export ชื่อตรงกัน เลือกผ่าน `art.ts`)
- `styles/festive.css` — keyframes `fx-*`; ทุกชิ้นต้องอยู่ใต้ class `fx` ไม่งั้นจะไม่หยุดเมื่อเครื่องตั้งลดการเคลื่อนไหว
- คอมโพเนนต์เดิม (`CitizenShell`, `BottomNav`, `ComplaintCTA`, `ServiceGrid`, `GarbageHomeCard`) รับ prop `festive` — ไม่ส่ง = หน้าตาเดิม
- `pages/index.tsx` ใช้ `getStaticProps` + `revalidate: 60` ให้ HTML แรกมาถูกธีม แล้ว `useFestiveTheme` เช็กซ้ำทุกนาทีฝั่งเบราว์เซอร์
