import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const faqItems = [
  {
    question: "โบท็อกซ์/ฟิลเลอร์/เลเซอร์ เลือกอะไรดี?",
    answer:
      "ขึ้นกับปัญหาและเป้าหมายของคุณ เช่น ริ้วรอยจากการแสดงสีหน้า โครงสร้างใบหน้า หรือปัญหาผิว แนะนำเริ่มจากการประเมินโดยแพทย์เพื่อเลือกวิธีที่เหมาะสมและปลอดภัย",
  },
  {
    question: "ต้องเตรียมตัวยังไงก่อนมาคลินิก?",
    answer:
      "ควรแจ้งโรคประจำตัว ประวัติแพ้ยา/แพ้สาร และยาที่ใช้อยู่ (รวมถึงอาหารเสริม) ให้ครบ หากมีงานสำคัญควรเผื่อเวลาเรื่องอาการบวม/รอยช้ำที่อาจเกิดขึ้นตามความเป็นจริงของแต่ละบริการ",
  },
  {
    question: "ทำแล้วเห็นผลเมื่อไหร่ และอยู่ได้นานแค่ไหน?",
    answer:
      "ระยะเวลาเห็นผลและความคงอยู่แตกต่างกันตามชนิดหัตถการ สภาพผิว/โครงสร้าง และการดูแลหลังทำ แพทย์จะอธิบายช่วงเวลาที่คาดได้อย่างเหมาะสมในการประเมินก่อนทำ",
  },
  {
    question: "มีความเสี่ยงไหม?",
    answer:
      "ทุกหัตถการมีความเสี่ยงที่เป็นไปได้ เช่น บวม แดง รอยช้ำ หรืออาการไม่พึงประสงค์อื่น ๆ คลินิกจะอธิบายความเสี่ยง ข้อห้าม และการดูแลหลังทำให้ชัดเจนก่อนเริ่ม",
  },
  {
    question: "ต้องนัดก่อนหรือ Walk-in ได้ไหม?",
    answer:
      "เพื่อให้มีเวลาประเมินและดูแลอย่างละเอียด แนะนำให้นัดหมายล่วงหน้า โดยสามารถส่งข้อมูลเบื้องต้นเพื่อช่วยจัดตารางให้เหมาะสมได้",
  },
] as const;

export function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-white">
      <Container className="py-14 sm:py-20">
        <SectionHeading
          eyebrow="FAQ"
          title="คำถามที่พบบ่อย"
          subtitle="คำตอบแบบกระชับเพื่อช่วยตัดสินใจอย่างมีข้อมูล (รายละเอียดเฉพาะบุคคลควรประเมินโดยแพทย์)"
        />

        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          {faqItems.map((f) => (
            <details
              key={f.question}
              className="group rounded-[var(--radius-xl)] border border-[color:var(--color-border)] bg-[color:var(--color-surface-2)] px-5 py-4"
            >
              <summary className="cursor-pointer list-none text-sm font-semibold tracking-tight">
                <span>{f.question}</span>
                <span className="float-right text-[color:var(--color-sage)] group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-7 text-black/70">{f.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

