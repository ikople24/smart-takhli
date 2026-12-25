// pages/index.tsx
// หน้าแรกฝั่งประชาชน (โฉมใหม่ — cutover จาก /preview 2026-08-19)
// spec: docs/superpowers/specs/2026-08-18-citizen-home-redesign-design.md
import { useEffect, useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import CitizenShell from "@/components/citizen/CitizenShell";
import HeaderCard from "@/components/citizen/home/HeaderCard";
import EnvCards from "@/components/citizen/home/EnvCards";
import ComplaintCTA from "@/components/citizen/home/ComplaintCTA";
import ServiceGrid from "@/components/citizen/home/ServiceGrid";
import NewsSection from "@/components/citizen/home/NewsSection";
import SpecialFormModal from "@/components/sm-health/SpacialFormModal";
import SchoolSurveyModal from "@/components/smart-school/survey/SchoolSurveyModal";
import EquipmentRow from "@/components/citizen/home/EquipmentRow";
import GarbageHomeCard from "@/components/garbage/GarbageHomeCard";
import FloodReliefCard from "@/components/flood-relief/FloodReliefCard";
import StatsRow from "@/components/citizen/home/StatsRow";
import Footer from "@/components/Footer";
import FestiveHero from "@/components/citizen/festive/FestiveHero";
import { festiveArt } from "@/components/citizen/festive/art";
import { useFestiveTheme } from "@/components/citizen/festive/useFestiveTheme";
import { festiveThemeAt, type FestiveTheme } from "@/lib/festive/theme";
import { useMenuStore } from "@/stores/useMenuStore";
import { useHealthMenuStore } from "@/stores/useHealthMenuStore";
import { BookOpen, Download } from "lucide-react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

// คิดธีมเทศกาลฝั่งเซิร์ฟเวอร์ให้ HTML แรกมาถูกธีมเลย (ไม่กระพริบ) — สร้างหน้าใหม่ไม่เกินนาทีละครั้ง
export function getStaticProps() {
  return { props: { initialFestive: festiveThemeAt(new Date()) }, revalidate: 60 };
}

export default function PreviewHome({ initialFestive }: { initialFestive: FestiveTheme | null }) {
  const festive = useFestiveTheme(initialFestive);
  const art = festive ? festiveArt[festive] : null;
  const router = useRouter();
  const { menu, fetchMenu, menuLoading } = useMenuStore();
  const [hasFetched, setHasFetched] = useState(false);
  const [showSpecialForm, setShowSpecialForm] = useState(false);
  const [showEducationForm, setShowEducationForm] = useState(false);
  const [specialFormData, setSpecialFormData] = useState({ name: "", phone: "", equipment: "", reason: "" });
  const { menu: healthMenu, loading: healthLoading, fetchMenu: fetchHealthMenu } = useHealthMenuStore();
  const [hasFetchedHealth, setHasFetchedHealth] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    if (!hasFetched && menu.length === 0 && !menuLoading) {
      fetchMenu();
      setHasFetched(true);
    }
  }, [menu.length, fetchMenu, menuLoading, hasFetched]);

  useEffect(() => {
    if (!hasFetchedHealth && healthMenu.length === 0 && !healthLoading) {
      fetchHealthMenu();
      setHasFetchedHealth(true);
    }
  }, [healthMenu.length, fetchHealthMenu, healthLoading, hasFetchedHealth]);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  // หมวดบริการเปิด modal เดิม — หมวดร้องเรียนเป็นลิงก์เข้า wizard ใน ServiceGrid แล้ว
  const handleSelect = (label: string) => {
    if (label === "ลงทะเบียนกายอุปกรณ์") setShowSpecialForm(true);
    else if (label === "สำรวจการศึกษา") setShowEducationForm(true);
  };

  return (
    <>
      <Head>
        <title>เทศบาลเมืองตาคลี · Smart Takhli</title>
        <meta
          name="description"
          content="เทศบาลเมืองตาคลี ยินดีให้บริการทุกช่วงวัย ผู้สูงอายุและผู้พิการสามารถขอยืมกายอุปกรณ์ได้ แจ้งทุกข์-แจ้งเหตุ ติดตามสถานะเรื่องร้องเรียน ตรวจคุณภาพอากาศ PM2.5 น้ำประปา และตารางรถเก็บขยะ"
        />
        <meta property="og:title" content="เทศบาลเมืองตาคลี · Smart Takhli" />
        <meta
          property="og:description"
          content="เทศบาลเมืองตาคลี ยินดีให้บริการทุกช่วงวัย ผู้สูงอายุและผู้พิการสามารถขอยืมกายอุปกรณ์ได้"
        />
      </Head>
      <CitizenShell festive={festive}>
        {/* หัวเรื่องหลักของหน้า — ซ่อนจากตา แต่ crawler เห็นและ screen reader อ่านเป็นอย่างแรก */}
        <h1 className="sr-only">
          เทศบาลเมืองตาคลี ยินดีให้บริการทุกช่วงวัย ผู้สูงอายุและผู้พิการสามารถขอยืมกายอุปกรณ์ได้
        </h1>
        {festive ? <FestiveHero theme={festive} /> : <HeaderCard />}
        {/* ศูนย์ช่วยเหลือน้ำท่วม — โชว์เฉพาะตอนศูนย์ฯ เปิด (FloodSettings.centerOpen) */}
        <FloodReliefCard />
        {art ? (
          <div className="fx relative mt-6 flow-root">
            <EnvCards />
            {/* ของประดับเกาะขอบบนการ์ด — ระยะ 12px คือ mt-3 ของ EnvCards */}
            <div aria-hidden className="pointer-events-none absolute inset-x-4 top-3">
              <art.EnvLeft />
              <art.EnvRight />
            </div>
          </div>
        ) : (
          <EnvCards />
        )}

        <section className="mx-4 mt-4">
          <h2 className="text-[15px] font-bold">ตารางรถเก็บขยะ</h2>
          <div className="mt-3">
            <GarbageHomeCard festive={festive} />
          </div>
        </section>

        <ComplaintCTA onStart={() => router.push("/report")} festive={festive} />
        <ServiceGrid menu={menu} loading={menuLoading} onSelect={handleSelect} festive={festive} />

        <section className="mx-4 mt-6">
          <h2 className="text-[15px] font-bold">ศูนย์กายอุปกรณ์</h2>
          <p className="text-[11px] text-[#9590A8]">ยืม-คืนอุปกรณ์ช่วยเหลือผู้ป่วยและผู้สูงอายุ</p>
          <div className="mt-3">
            <EquipmentRow menu={healthMenu} loading={healthLoading} />
          </div>
        </section>

        <NewsSection />

        <div className="mx-4 mt-8 flex items-center justify-center gap-4 text-sm text-[#7C3AED]">
          <a href="https://heyzine.com/flip-book/7cf559d572.html" className="flex items-center gap-1 hover:underline">
            <BookOpen size={16} />
            คู่มือประชาชน
          </a>
          <Link href="/papar/flushing" className="text-[#9590A8] hover:underline">
            สำหรับเจ้าหน้าที่
          </Link>
          {deferredPrompt && (
            <button
              type="button"
              onClick={() => {
                deferredPrompt.prompt();
                deferredPrompt.userChoice.then(() => setDeferredPrompt(null));
              }}
              className="flex items-center gap-1 rounded-full bg-[#7C3AED] px-4 py-2 text-white"
            >
              <Download size={16} />
              ติดตั้งแอป
            </button>
          )}
        </div>

        <StatsRow />

        <Footer />
        {art ? (
          <div className="fx">
            <art.FooterScene />
          </div>
        ) : (
          <div className="h-8" />
        )}
      </CitizenShell>

      {showSpecialForm && (
        <SpecialFormModal formData={specialFormData} setFormData={setSpecialFormData} onClose={() => setShowSpecialForm(false)} />
      )}
      <SchoolSurveyModal isOpen={showEducationForm} onClose={() => setShowEducationForm(false)} />
    </>
  );
}
