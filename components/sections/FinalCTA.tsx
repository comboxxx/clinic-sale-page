import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { site } from "@/lib/site";

export function FinalCTA() {
  return (
    <section
      id="booking"
      aria-labelledby="booking-title"
      className="bg-[color:var(--color-surface-2)]"
    >
      <Container className="py-14 sm:py-20">
        <div className="rounded-[var(--radius-xl)] border border-[color:var(--color-border)] bg-white p-7 shadow-[var(--shadow-soft)] sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div>
              <h2
                id="booking-title"
                className="text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                พร้อมเริ่มจากการปรึกษาอย่างสบายใจ
              </h2>
              <p className="mt-3 text-base leading-7 text-black/70">
                ส่งข้อมูลเบื้องต้นเพื่อให้ทีมงานช่วยจัดคิวและแนะนำขั้นตอน จากนั้นพบแพทย์เพื่อประเมินจริงก่อนตัดสินใจ
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <ButtonLink
                  href={`tel:${site.phoneE164}`}
                  variant="primary"
                  size="lg"
                >
                  โทรนัดคิว {site.phoneDisplay}
                </ButtonLink>
                <ButtonLink href="#services" variant="secondary" size="lg">
                  ทบทวนบริการอีกครั้ง
                </ButtonLink>
              </div>

              <p className="mt-4 text-xs leading-5 text-black/60">
                หมายเหตุ: เพื่อความปลอดภัยและความเหมาะสม แนะนำให้รับการประเมินก่อนทุกครั้ง
              </p>
            </div>

            <Card className="p-6 sm:p-7">
              <h3 className="text-base font-semibold">ข้อมูลติดต่อ</h3>
              <ul className="mt-4 space-y-3 text-sm text-black/70">
                <li>
                  <span className="font-semibold text-black">โทร:</span>{" "}
                  <a className="hover:underline text-black" href={`tel:${site.phoneE164}`}>
                    {site.phoneDisplay}
                  </a>
                </li>
                <li>
                  <span className="font-semibold text-black">LINE:</span>{" "}
                  {site.lineId}
                </li>
                <li>
                  <span className="font-semibold text-black">ที่อยู่:</span>{" "}
                  {site.address}
                </li>
                <li>
                  <span className="font-semibold text-black">เวลา:</span>{" "}
                  {site.hours}
                </li>
              </ul>
              <div className="mt-6 rounded-[var(--radius-xl)] bg-[color:var(--color-mint)] p-4">
                <p className="text-sm font-semibold">เคสเร่งด่วน/อาการผิดปกติ</p>
                <p className="mt-1 text-sm leading-6 text-black/70">
                  หากมีอาการที่กังวลหลังทำ ควรติดต่อคลินิกทันทีเพื่อรับคำแนะนำที่เหมาะสม
                </p>
              </div>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}

