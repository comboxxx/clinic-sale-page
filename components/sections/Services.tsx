import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

const services = [
  {
    name: "โบท็อกซ์ (Botulinum toxin)",
    desc: "เหมาะสำหรับลดการทำงานของกล้ามเนื้อบางมัดเพื่อลดริ้วรอยจากการแสดงสีหน้า และปรับสมดุลใบหน้าแบบค่อยเป็นค่อยไป",
    points: ["วางแผนปริมาณให้พอดี", "โฟกัสความเป็นธรรมชาติ", "ประเมินข้อห้ามก่อนทำ"],
  },
  {
    name: "ฟิลเลอร์ (Hyaluronic acid)",
    desc: "เติมเต็ม/พยุงโครงสร้างในจุดที่เหมาะสม เพื่อความละมุนของสัดส่วนใบหน้า โดยเน้นความปลอดภัยและการเลือกตำแหน่งอย่างระมัดระวัง",
    points: ["เลือกชั้นผิวและตำแหน่งอย่างเหมาะสม", "อธิบายความเสี่ยงและการดูแล", "ติดตามหลังทำ"],
  },
  {
    name: "เลเซอร์ผิว (Laser)",
    desc: "ดูแลปัญหาผิวบางประเภท เช่น ความหมองคล้ำ รอยแดง รูขุมขน หรือพื้นผิวไม่เรียบ โดยจะเลือกชนิด/พลังงานให้เหมาะกับสภาพผิว",
    points: ["ปรับพลังงานตามผิวจริง", "เน้นการฟื้นตัวและกันแดด", "แนะนำจำนวนครั้งอย่างสมเหตุสมผล"],
  },
] as const;

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-white">
      <Container className="py-14 sm:py-20">
        <SectionHeading
          eyebrow="SERVICES"
          title="บริการหลักที่คัดสรรแบบพรีเมียม"
          subtitle="เราเน้น “ความพอดี” และการประเมินก่อนทำ เพื่อให้แผนการดูแลเหมาะกับใบหน้าและสภาพผิวของคุณ"
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {services.map((s) => (
            <Card key={s.name} className="p-6 sm:p-7">
              <h3 className="text-lg font-semibold tracking-tight">{s.name}</h3>
              <p className="mt-3 text-sm leading-6 text-black/70">{s.desc}</p>
              <ul className="mt-5 space-y-2 text-sm text-black/70">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-[color:var(--color-sage)]"
                    />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        <p className="mt-8 text-center text-xs leading-5 text-black/60">
          หมายเหตุ: การเลือกบริการขึ้นกับการประเมินโดยแพทย์และข้อบ่งชี้ของแต่ละบุคคล
          ไม่ควรคาดหวังผลลัพธ์แบบเดียวกันในทุกคน
        </p>
      </Container>
    </section>
  );
}

