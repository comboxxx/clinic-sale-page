import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";

export function Doctor() {
  return (
    <section id="doctor" aria-labelledby="doctor-title" className="bg-white">
      <Container className="py-14 sm:py-20">
        <SectionHeading
          eyebrow="DOCTOR"
          title="ดูแลโดยแพทย์ (ข้อมูลสมมติ)"
          subtitle="เราให้ความสำคัญกับการประเมิน การสื่อสาร และความปลอดภัยเป็นอันดับแรก"
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <Card className="p-6 sm:p-8">
            <h3 className="text-lg font-semibold tracking-tight">
              พญ. ชนากานต์ วัฒนศิริ
            </h3>
            <p className="mt-1 text-sm text-black/70">
              แพทย์เวชปฏิบัติด้านความงาม (ข้อมูลสมมติ) • ใบอนุญาตประกอบวิชาชีพเวชกรรม
              เลขที่ 12345 (ข้อมูลสมมติ)
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[var(--radius-xl)] bg-[color:var(--color-surface-2)] p-4">
                <p className="text-sm font-semibold">แนวทางการทำงาน</p>
                <ul className="mt-3 space-y-2 text-sm text-black/70">
                  <li>ประเมินก่อนทำและอธิบายความคาดหวังที่เป็นจริง</li>
                  <li>เน้นความเป็นธรรมชาติและความพอดีของสัดส่วน</li>
                  <li>แนะนำการดูแลหลังทำและนัดติดตามเมื่อเหมาะสม</li>
                </ul>
              </div>
              <div className="rounded-[var(--radius-xl)] bg-[color:var(--color-mint)] p-4">
                <p className="text-sm font-semibold">การอบรม (ตัวอย่าง)</p>
                <ul className="mt-3 space-y-2 text-sm text-black/70">
                  <li>Facial Anatomy & Safe Injection Workshop</li>
                  <li>HA Filler Complication Management</li>
                  <li>Laser Safety & Skin Assessment</li>
                </ul>
              </div>
            </div>

            <p className="mt-6 text-xs leading-5 text-black/60">
              หมายเหตุ: ข้อมูลแพทย์และการอบรมเป็นข้อมูลสมมติสำหรับหน้าเดโม
            </p>
          </Card>

          <div className="rounded-[var(--radius-xl)] border border-[color:var(--color-border)] bg-[color:var(--color-surface-2)] p-6 sm:p-8">
            <h3 className="text-base font-semibold">เหมาะกับใคร</h3>
            <p className="mt-2 text-sm leading-6 text-black/70">
              หากคุณต้องการลุคที่ดูสวยแบบเป็นธรรมชาติและให้ความสำคัญกับการสื่อสารที่ชัดเจน
              การประเมินก่อนทำ และการดูแลหลังทำอย่างเป็นระบบ
            </p>
            <h3 className="mt-6 text-base font-semibold">ไม่เหมาะกับใคร</h3>
            <p className="mt-2 text-sm leading-6 text-black/70">
              ผู้ที่คาดหวังผลลัพธ์แบบ “ทันทีและเปลี่ยนสุด” โดยไม่คำนึงถึงข้อจำกัดและความเสี่ยง
              (แพทย์จะช่วยประเมินและเสนอทางเลือกที่เหมาะสม)
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

