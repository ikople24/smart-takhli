import BottomNav from "./BottomNav";
import TopNavbar from "./TopNavbar";
import { LayoutAdmin } from "./LayoutAdmin";
import { useRouter } from "next/router";

// metadata สำหรับแต่ละ admin page — title / subtitle / breadcrumbs / noSidebar
const ADMIN_META = {
  '/admin':                           { title: 'ตั้งค่าหน้าจอ' },
  '/admin/dashboard':                 { title: 'แดชบอร์ด' },
  '/admin/manage-complaints':         { title: 'การร้องเรียน' },
  '/admin/smart-health':              { title: 'Smart Health' },
  '/admin/smart-school':              { title: 'Smart School' },
  '/admin/register-user':             { title: 'จัดการผู้ใช้งาน' },
  '/admin/manage-activities':         { title: 'จัดการกิจกรรม' },
  '/admin/pm25-settings':             { title: 'จัดการ PM2.5' },
  '/admin/feedback-analysis':         { title: 'วิเคราะห์ความคิดเห็น' },
  // subtitle/breadcrumbs ตัดออก — หน้ามี header card ของเจ้าหน้าที่เอง (โฉมใหม่ 2026-09)
  '/admin/my-tasks':                  { title: 'งานของฉัน' },
  // task-pool: หน้ามี h1 ของตัวเอง — ไม่ใส่ title ที่นี่ ไม่งั้นชื่อซ้ำสองที่ (เจ้าของแจ้ง 2026-09-01)
  // หน้าจอ 3 รายละเอียดงาน — full-page: ไม่มี sidebar/sub-header (หน้ามี header bar ← กลับ + breadcrumb เอง)
  '/admin/my-tasks/[assignmentId]':   { title: 'รายละเอียดงาน', noSidebar: true, fullBleed: true },
  '/admin/notifications': {
    title: 'การแจ้งเตือน',
    subtitle: 'ดูและจัดการการแจ้งเตือนของคุณ',
    breadcrumbs: [
      { label: 'Dashboard', href: '/admin/dashboard' },
      { label: 'การแจ้งเตือน' },
    ],
  },
  '/admin/analytics': {
    title: 'วิเคราะห์สถิติ',
    subtitle: 'ภาพรวมประสิทธิภาพและแนวโน้มของระบบ',
    breadcrumbs: [
      { label: 'Admin', href: '/admin' },
      { label: 'วิเคราะห์สถิติ' },
    ],
  },
  // /admin/recycle: หน้ามีหัวการ์ด "พระสังข์หอบทอง" ของตัวเองแล้ว — ไม่ใส่ title ที่นี่ ไม่งั้นชื่อซ้ำสองที่ (เจ้าของแจ้ง 2026-11-19)
  '/admin/recycle/deposit': {
    title: 'บันทึกการฝาก',
    breadcrumbs: [{ label: 'พระสังข์หอบทอง', href: '/admin/recycle' }, { label: 'บันทึกการฝาก' }],
  },
  '/admin/recycle/redeem': {
    title: 'แลกของ (ตัดยอด)',
    breadcrumbs: [{ label: 'พระสังข์หอบทอง', href: '/admin/recycle?tab=rewards' }, { label: 'แลกของ' }],
  },
  '/admin/recycle/members/new': {
    title: 'เพิ่มสมาชิก',
    breadcrumbs: [{ label: 'พระสังข์หอบทอง', href: '/admin/recycle?tab=members' }, { label: 'เพิ่มสมาชิก' }],
  },
  '/admin/recycle/members/[id]': {
    title: 'ข้อมูลสมาชิก',
    breadcrumbs: [{ label: 'พระสังข์หอบทอง', href: '/admin/recycle?tab=members' }, { label: 'ข้อมูลสมาชิก' }],
  },
  '/admin/smart-papar/water-quality':   { title: 'คุณภาพน้ำ (ประปา)' },
  '/admin/smart-light':               { title: 'เสาไฟสาธารณะ (กองช่าง)', fullBleed: true },
  '/admin/smart-waste':               { title: 'ระบบบริหารจัดการขยะ' },
  // subtitle อยู่ที่ DashboardHeader ในหน้าแล้ว — ใส่ซ้ำที่นี่จะขึ้นสองที่
  '/admin/garbage':                   { title: 'ตารางเดินรถเก็บขยะ' },
  // แดชบอร์ดเต็มจอ — มี header ของตัวเอง
  '/admin/flood-relief':              { title: 'ศูนย์ช่วยเหลือน้ำท่วม', fullBleed: true },
  '/admin/settings/organizations':     { title: 'ข้อมูลองค์กร', subtitle: 'จัดการข้อมูลองค์กรและสำนักงาน' },
  '/admin/settings/communities':       { title: 'ข้อมูลชุมชน', subtitle: 'จัดการข้อมูลชุมชนในพื้นที่' },
  '/admin/settings/geojson-map':      { title: 'แผนที่ GeoJSON', subtitle: 'จัดการและแสดงผล GeoJSON พื้นที่บริการ' },
  '/admin/superadmin':                { title: 'การบริหารระบบ' },
  '/admin/superadmin/audit-log':      { title: 'Audit Log' },
  '/admin/superadmin/department-heads': { title: 'ตั้งค่าหัวหน้ากอง', subtitle: 'ใครมอบหมาย/โอนงานในกองได้ (โมดูลงานเจ้าหน้าที่)' },
  '/admin/superadmin/flood-relief':   { title: 'ศูนย์ช่วยเหลือน้ำท่วม', subtitle: 'เปิด/ปิดศูนย์ฯ · เบอร์ · ประกาศบนหน้าแรก' },
  '/admin/superadmin/task-settings':  { title: 'วันหยุดและกำหนดปิดงาน', subtitle: 'กำหนดปิดเรื่องนับวันทำการ จ.–ศ. ไม่รวมวันหยุดราชการ (โมดูลงานเจ้าหน้าที่)' },
  '/admin/superadmin/setup':          { title: 'ตั้งค่า Superadmin', noSidebar: true },
};

const Layout = ({ children }) => {
  const router = useRouter();
  const isAdminRoute = router.pathname.startsWith("/admin");

  // หน้าเล่มพิมพ์ ม.10 — ต้องอยู่นอก chrome ของแอดมินทั้งหมด
  // เพราะ wrapper ของ admin เป็น h-screen + overflow-hidden ซึ่งตัดเนื้อหาที่ล้นจอทิ้ง
  // → สั่งพิมพ์แล้วจะได้แค่หน้าเดียว (และ sidebar จะติดไปในกระดาษด้วย)
  if (router.pathname === "/admin/m10/print") {
    return <>{children}</>;
  }

  if (isAdminRoute) {
    // หา metadata ตาม pathname (fallback ว่างถ้าไม่มีใน map)
    const meta = ADMIN_META[router.pathname] || {};
    return (
      <div className="h-screen overflow-hidden w-full min-w-[320px]">
        {/*
          LayoutAdmin อยู่ที่นี่ (ไม่ใช่ใน page component)
          → sidebar state ไม่ถูก reset เมื่อ navigate ระหว่าง admin pages
        */}
        <LayoutAdmin
          title={meta.title}
          subtitle={meta.subtitle}
          breadcrumbs={meta.breadcrumbs}
          noSidebar={meta.noSidebar}
          fullBleed={meta.fullBleed}
        >
          {children}
        </LayoutAdmin>
      </div>
    );
  }

  // หน้าฝั่งประชาชนโฉมใหม่ (citizen shell) มี chrome ของตัวเอง — ไม่ครอบ layout เดิม
  // (/, /report, /status, /activities, /pm25, /papar + /papar/report (exact — /papar/flushing ยังใช้ layout เดิม), /flood/* —
  //  /elderly/checkin — หน้า public อื่นเช่น /garbage /complaint ยังใช้ layout เดิม)
  const isCitizenRoute =
    ["/", "/report", "/activities", "/pm25", "/papar", "/papar/report"].includes(router.pathname) ||
    router.pathname.startsWith("/status") ||
    router.pathname === "/flood" ||
    router.pathname.startsWith("/flood/") ||
    // เช็คอินโรงเรียนผู้สูงอายุ — หน้าเต็มจอมีแถบเมนูล่างของตัวเอง (2026-10)
    router.pathname === "/elderly/checkin";
  if (isCitizenRoute) {
    return <>{children}</>;
  }

  // /garbage มี UI เต็มหน้าของตัวเอง — ไม่แสดง BottomNav เก่าซ้อน (เจ้าของสั่ง 2026-08-20)
  const hideOldBottomNav = router.pathname === "/garbage";

  // Public / User pages: layout เดิม
  return (
    <div className="min-h-screen flex flex-col bg-gray-100 w-full min-w-[320px]">
      <TopNavbar />
      <main className={`flex-1 ${hideOldBottomNav ? "pb-4" : "pb-16"} px-4 pt-4 flex flex-col gap-4 w-full overflow-x-hidden`}>
        <div className="w-full">{children}</div>
      </main>
      {!hideOldBottomNav && <BottomNav />}
    </div>
  );
};

export default Layout;
