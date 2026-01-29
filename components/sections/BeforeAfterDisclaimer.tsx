import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function BeforeAfterDisclaimer() {
  return (
    <section aria-labelledby="ba-title" className="bg-white">
      <Container className="py-14 sm:py-20">
        <SectionHeading
          eyebrow="TRANSPARENCY"
          title="Before / After และผลลัพธ์ที่ควรเข้าใจ"
          subtitle="เรายึดหลักการสื่อสารที่ตรงไปตรงมาเพื่อให้คุณตัดสินใจได้อย่างมั่นใจ"
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2 lg:items-start">
          <div className="rounded-[var(--radius-xl)] border border-[color:var(--color-border)] bg-[color:var(--color-surface-2)] p-6 sm:p-7">
            <h3 className="text-base font-semibold">ข้อควรทราบเกี่ยวกับภาพ Before/After</h3>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-black/70">
              <li>
                ภาพตัวอย่าง (หากมี) ใช้เพื่อการให้ข้อมูลและแนวทางเท่านั้น
                ไม่ได้การันตีผลลัพธ์ว่าจะเหมือนกันในทุกคน
              </li>
              <li>
                ผลลัพธ์ขึ้นกับหลายปัจจัย เช่น สภาพผิว โครงสร้างใบหน้า ไลฟ์สไตล์
                การดูแลหลังทำ และการตอบสนองของแต่ละบุคคล
              </li>
              <li>
                ระยะเวลาการเห็นผลและการคงอยู่ของผลลัพธ์อาจแตกต่างกัน
                แพทย์จะประเมินและอธิบายอย่างเหมาะสมก่อนเริ่ม
              </li>
            </ul>
          </div>

          <div className="rounded-[var(--radius-xl)] border border-[color:var(--color-border)] bg-white p-6 sm:p-7 shadow-[var(--shadow-soft)]">
            <h3 className="text-base font-semibold">คำแนะนำเพื่อความปลอดภัย</h3>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-black/70">
              <li>
                แจ้งโรคประจำตัว ประวัติแพ้ยา/แพ้สาร และยาที่ใช้อยู่ทุกครั้งก่อนรับบริการ
              </li>
              <li>
                หากมีอาการผิดปกติหลังทำ เช่น บวมมาก ปวดมาก ผื่นลมพิษ หรืออาการที่กังวล
                ควรติดต่อคลินิกเพื่อรับคำแนะนำทันที
              </li>
              <li>
                คำแนะนำเฉพาะบุคคลควรได้รับจากการพบแพทย์และการประเมินหน้างาน
              </li>
            </ul>
            <p className="mt-5 text-xs leading-5 text-black/60">
              หมายเหตุ: เนื้อหานี้ไม่ใช่คำแนะนำทางการแพทย์ และไม่ทดแทนการพบแพทย์
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

