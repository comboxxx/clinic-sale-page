import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

const testimonials = [
  {
    quote:
      "ชอบที่คุณหมออธิบายข้อดีข้อจำกัดชัดเจน ไม่เร่งตัดสินใจ ทำแล้วหน้าดูสดขึ้นแต่ยังเป็นเรา",
    name: "คุณนลิน (ข้อมูลสมมติ)",
    detail: "รับบริการโบท็อกซ์ • ประเมินและติดตามผล",
  },
  {
    quote:
      "บรรยากาศคลินิกสะอาด สบาย ทีมงานดูแลดี ได้คำแนะนำการดูแลหลังทำละเอียดมาก",
    name: "คุณวรรณ (ข้อมูลสมมติ)",
    detail: "รับบริการเลเซอร์ผิว • วางแผนเป็นคอร์สแบบสมเหตุสมผล",
  },
  {
    quote:
      "กังวลเรื่องฟิลเลอร์มาก แต่ที่นี่ให้ข้อมูลความเสี่ยงและวิธีดูแลครบ รู้สึกปลอดภัยและมั่นใจ",
    name: "คุณพิม (ข้อมูลสมมติ)",
    detail: "รับบริการฟิลเลอร์ • เน้นความเป็นธรรมชาติ",
  },
] as const;

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="bg-white">
      <Container className="py-14 sm:py-20">
        <SectionHeading
          eyebrow="TESTIMONIALS"
          title="เสียงจากคนไข้ (ข้อมูลสมมติ)"
          subtitle="ตัวอย่างข้อความรีวิวเพื่อสื่อสารโทนแบรนด์และประสบการณ์ โดยไม่กล่าวอ้างเกินจริง"
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.name} className="p-6 sm:p-7">
              <p className="text-sm leading-7 text-black/80">“{t.quote}”</p>
              <div className="mt-5 border-t border-[color:var(--color-border)] pt-4">
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="mt-1 text-xs text-black/60">{t.detail}</p>
              </div>
            </Card>
          ))}
        </div>

        <p className="mt-8 text-center text-xs leading-5 text-black/60">
          หมายเหตุ: รีวิวเป็นข้อมูลสมมติสำหรับหน้าเดโม ผลลัพธ์จริงขึ้นกับแต่ละบุคคล
        </p>
      </Container>
    </section>
  );
}

