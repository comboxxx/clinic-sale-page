import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";

const plans = [
  {
    name: "เริ่มต้น: Botox Focus",
    price: "เริ่มต้น 4,900.-",
    note: "ขึ้นกับบริเวณและปริมาณที่เหมาะสม",
    items: ["ประเมินก่อนทำโดยแพทย์", "แนะนำการดูแลหลังทำ", "นัดติดตามเมื่อเหมาะสม"],
    highlight: false,
  },
  {
    name: "เริ่มต้น: Filler Balance",
    price: "เริ่มต้น 9,900.-",
    note: "ขึ้นกับชนิด/ปริมาณและตำแหน่ง",
    items: ["ออกแบบสัดส่วนแบบธรรมชาติ", "อธิบายความเสี่ยงและข้อจำกัด", "ติดตามอาการหลังทำ"],
    highlight: true,
  },
  {
    name: "เริ่มต้น: Laser Glow",
    price: "เริ่มต้น 2,900.-",
    note: "ขึ้นกับชนิดเลเซอร์และสภาพผิว",
    items: ["ประเมินผิวและปรับพลังงาน", "แผนการดูแลผิวหลังทำ", "แนะนำจำนวนครั้งแบบสมเหตุสมผล"],
    highlight: false,
  },
] as const;

export function PricingTeaser() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="bg-[color:var(--color-surface-2)]"
    >
      <Container className="py-14 sm:py-20">
        <SectionHeading
          eyebrow="PRICING"
          title="ราคาแบบโปร่งใส (ตัวอย่าง)"
          subtitle="ราคาเป็น “ตัวอย่าง” เพื่อให้เห็นภาพคร่าว ๆ ค่าใช้จ่ายจริงขึ้นกับการประเมินและข้อบ่งชี้ของแต่ละบุคคล"
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <Card
              key={p.name}
              className={`p-6 sm:p-7 ${
                p.highlight
                  ? "relative ring-2 ring-[color:var(--color-sage)] ring-offset-2 ring-offset-[color:var(--color-surface-2)]"
                  : ""
              }`}
            >
              {p.highlight ? (
                <p className="inline-flex items-center rounded-full bg-[color:var(--color-mint)] px-3 py-1 text-xs font-semibold text-[color:var(--color-sage)] border border-[color:var(--color-border)]">
                  แนะนำ
                </p>
              ) : null}
              <h3 className={`text-base font-semibold ${p.highlight ? "mt-3" : ""}`}>
                {p.name}
              </h3>
              <p className="mt-3 text-3xl font-semibold tracking-tight">
                {p.price}
              </p>
              <p className="mt-2 text-sm text-black/60">{p.note}</p>
              <ul className="mt-5 space-y-2 text-sm text-black/70">
                {p.items.map((i) => (
                  <li key={i} className="flex gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-[color:var(--color-sage)]"
                    />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <ButtonLink href="#booking" variant={p.highlight ? "primary" : "secondary"}>
                  ขอประเมินราคา
                </ButtonLink>
              </div>
            </Card>
          ))}
        </div>

        <p className="mt-8 text-center text-xs leading-5 text-black/60">
          หมายเหตุ: ราคา/แพ็กเกจเป็นข้อมูลสมมติสำหรับหน้าเดโม อาจมีเงื่อนไขและเปลี่ยนแปลงได้
        </p>
      </Container>
    </section>
  );
}

