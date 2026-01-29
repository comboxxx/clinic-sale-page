import { site } from "@/lib/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-[color:var(--color-border)] bg-[color:var(--color-surface-2)]">
      <Container className="py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="text-sm font-semibold">{site.name}</p>
            <p className="mt-2 text-sm leading-6 text-black/70">
              คลินิกความงามพรีเมียม (ข้อมูลสมมติ) ให้ความสำคัญกับข้อมูลที่ชัดเจน
              ความปลอดภัย และการตัดสินใจที่เหมาะสมกับแต่ละบุคคล
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold">ติดต่อ</p>
            <ul className="mt-2 space-y-2 text-sm text-black/70">
              <li>
                โทร:{" "}
                <a className="text-black hover:underline" href={`tel:${site.phoneE164}`}>
                  {site.phoneDisplay}
                </a>
              </li>
              <li>LINE: {site.lineId}</li>
              <li>ที่อยู่: {site.address}</li>
              <li>เวลาเปิดทำการ: {site.hours}</li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold">หมายเหตุ</p>
            <p className="mt-2 text-sm leading-6 text-black/70">
              ข้อมูลในหน้านี้จัดทำเพื่อการให้ข้อมูลทั่วไป ไม่ใช่คำแนะนำทางการแพทย์
              ผลลัพธ์อาจแตกต่างกันไป ควรรับการประเมินโดยแพทย์ก่อนตัดสินใจรับบริการ
            </p>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-[color:var(--color-border)] pt-6 text-xs text-black/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>เว็บไซต์ตัวอย่างสำหรับงานเดโม (fictional clinic)</p>
        </div>
      </Container>
    </footer>
  );
}

