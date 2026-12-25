import { useEffect, useState } from "react";
import { festivePreview, festiveThemeAt, type FestiveTheme } from "@/lib/festive/theme";

/**
 * ธีมเทศกาลตอนนี้ — เริ่มจากค่าที่เซิร์ฟเวอร์คิดมา (กันหน้ากระพริบ/hydration mismatch)
 * แล้วเช็กซ้ำทุกนาที คนที่เปิดหน้าค้างข้ามเที่ยงคืนจะเห็นธีมเปลี่ยนเอง
 */
export function useFestiveTheme(initial: FestiveTheme | null): FestiveTheme | null {
  const [theme, setTheme] = useState(initial);

  useEffect(() => {
    const update = () => {
      const preview = festivePreview(window.location.search);
      setTheme(preview === undefined ? festiveThemeAt(new Date()) : preview);
    };
    update();
    const t = setInterval(update, 60_000);
    return () => clearInterval(t);
  }, []);

  return theme;
}
