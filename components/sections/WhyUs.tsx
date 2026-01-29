import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

const factors = [
  {
    title: "ประเมินโดยแพทย์ก่อนเริ่ม",
    desc: "ซักประวัติ วางแผน และอธิบายทางเลือกที่เหมาะสม พร้อมข้อจำกัด/ความเสี่ยงที่ควรรู้",
  },
  {
    title: "โฟกัสความปลอดภัยและมาตรฐาน",
    desc: "ให้ความสำคัญกับความสะอาด กระบวนการที่เป็นระบบ และการดูแลหลังทำอย่างต่อเนื่อง",
  },
  {
    title: "สื่อสารตรงไปตรงมา",
    desc: "ไม่ใช้ถ้อยคำเกินจริง อธิบายผลลัพธ์ที่เป็นไปได้ และแนะนำจำนวนครั้งอย่างสมเหตุสมผล",
  },
  {
    title: "ดีไซน์ลุคแบบพรีเมียม",
    desc: "เน้นความเป็นธรรมชาติ ค่อยเป็นค่อยไป เพื่อผลลัพธ์ที่ดูสบายตาและเข้ากับใบหน้า",
  },
] as const;

export function WhyUs() {
  return (
    <section
      id="why-us"
      aria-labelledby="whyus-title"
      className="bg-[color:var(--color-surface-2)]"
    >
      <Container className="py-14 sm:py-20">
        <SectionHeading
          eyebrow="WHY US"
          title="ทำไมหลายคนถึงเลือกคลินิกที่ “พอดีและชัดเจน”"
          subtitle="เราวางประสบการณ์ให้เรียบง่าย แต่ละเอียดในมาตรฐาน เพื่อความสบายใจตั้งแต่ก่อนเริ่มจนถึงหลังทำ"
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {factors.map((f) => (
            <Card key={f.title} className="p-6 sm:p-7">
              <h3 className="text-base font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-6 text-black/70">{f.desc}</p>
            </Card>
          ))}
        </div>

        <div className="mt-10 rounded-[var(--radius-xl)] border border-[color:var(--color-border)] bg-white p-6 sm:p-8">
          <h3 className="text-base font-semibold">แนวทางการดูแลของเรา</h3>
          <ol className="mt-4 grid gap-3 text-sm text-black/70 sm:grid-cols-3">
            {[
              { t: "1) ประเมิน", d: "ซักประวัติ/เป้าหมายและข้อจำกัด" },
              { t: "2) อธิบาย", d: "ตัวเลือก ขั้นตอน การดูแลหลังทำ" },
              { t: "3) ติดตาม", d: "นัดติดตามตามความเหมาะสม" },
            ].map((s) => (
              <li
                key={s.t}
                className="rounded-[var(--radius-xl)] bg-[color:var(--color-mint)] p-4"
              >
                <p className="font-semibold text-black">{s.t}</p>
                <p className="mt-1">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

