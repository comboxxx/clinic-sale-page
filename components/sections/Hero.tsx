import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(900px_circle_at_20%_10%,var(--color-mint)_0%,transparent_55%),radial-gradient(700px_circle_at_80%_20%,var(--color-beige)_0%,transparent_55%)]"
      />
      <Container className="relative py-14 sm:py-10">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          {/* Left: copy */}
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[color:var(--color-sage)]">
              PREMIUM • MEDICAL • PERSONALIZED
            </p>
            <h1
              id="hero-title"
              className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-5xl"
            >
              ผิวดูสดใสอย่างเป็นธรรมชาติ{" "}
              <span className="text-[color:var(--color-sage)]">
                ด้วยแผนการดูแลที่พอดีกับคุณ
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-black/70 sm:text-lg">
              {site.name} (ข้อมูลสมมติ) ให้บริการด้านความงามภายใต้การประเมินรายบุคคล
              เน้นความปลอดภัย ข้อมูลชัดเจน และผลลัพธ์ที่ดูเป็นธรรมชาติ—ไม่เร่ง ไม่เกินจริง
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#booking" variant="primary" size="lg">
                นัดปรึกษาเบื้องต้น
              </ButtonLink>
              <ButtonLink href="#services" variant="secondary" size="lg">
                ดูบริการและแนวทาง
              </ButtonLink>
            </div>

            <ul className="mt-8 grid gap-3 text-sm text-black/70 sm:grid-cols-3">
              <li className="rounded-[var(--radius-xl)] border border-[color:var(--color-border)] bg-white/70 px-4 py-3">
                <p className="font-medium text-black">ประเมินก่อนเสมอ</p>
                <p className="mt-1">อธิบายตัวเลือกและความเสี่ยง</p>
              </li>
              <li className="rounded-[var(--radius-xl)] border border-[color:var(--color-border)] bg-white/70 px-4 py-3">
                <p className="font-medium text-black">มาตรฐานคลินิก</p>
                <p className="mt-1">การดูแลหลังทำ + นัดติดตาม</p>
              </li>
              <li className="rounded-[var(--radius-xl)] border border-[color:var(--color-border)] bg-white/70 px-4 py-3">
                <p className="font-medium text-black">ลุคพรีเมียม</p>
                <p className="mt-1">เน้นความเป็นธรรมชาติ</p>
              </li>
            </ul>
          </div>

          {/* Right: doctor photo (like reference layout) */}
          <div className="relative">
            <div className="overflow-hidden rounded-[var(--radius-xl)] border border-[color:var(--color-border)] bg-white shadow-[var(--shadow-soft)]">
              <div className="relative aspect-[16/10] w-full sm:aspect-[16/9] lg:aspect-[12/10] lg:max-h-[420px]">
                <Image
                  src="/images/shutterstock_352907537.jpg"
                  alt="แพทย์ผู้ดูแล (ภาพตัวอย่างสำหรับหน้าเดโม)"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover object-[65%_20%]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-white/35 via-transparent to-transparent"
                />
              </div>
              <div className="p-5 sm:p-6 bg-[color:var(--color-surface-2)]">
                <p className="text-sm font-semibold">พบแพทย์เพื่อประเมินก่อนทุกครั้ง</p>
                <p className="mt-1 text-sm leading-6 text-black/70">
                  อธิบายทางเลือก ข้อจำกัด และการดูแลหลังทำอย่างชัดเจน เพื่อให้คุณตัดสินใจได้อย่างสบายใจ
                </p>
                <div className="mt-4 grid gap-2 text-sm text-black/70">
                  {[
                    "เน้นความเป็นธรรมชาติและความพอดี",
                    "แนะนำจำนวนครั้งอย่างสมเหตุสมผล",
                    "มีการติดตามหลังทำตามความเหมาะสม",
                  ].map((t) => (
                    <div key={t} className="flex gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 rounded-full bg-[color:var(--color-sage)]"
                      />
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-3 text-xs leading-5 text-black/60">
              หมายเหตุ: ข้อมูลเพื่อให้ความรู้ทั่วไป ผลลัพธ์ขึ้นกับหลายปัจจัยและแตกต่างกันไป
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

