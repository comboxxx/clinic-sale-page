import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { WhyUs } from "@/components/sections/WhyUs";
import { BeforeAfterDisclaimer } from "@/components/sections/BeforeAfterDisclaimer";
import { Doctor } from "@/components/sections/Doctor";
import { Testimonials } from "@/components/sections/Testimonials";
import { PricingTeaser } from "@/components/sections/PricingTeaser";
import { FAQ, faqItems } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { site } from "@/lib/site";
import { getClinicJsonLd, getDoctorJsonLd, getFaqJsonLd, toJsonLd } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "คลินิกความงามพรีเมียม | ปรึกษาอย่างมั่นใจ",
  description:
    "คลินิกความงามพรีเมียม (ข้อมูลสมมติ) โบท็อกซ์ ฟิลเลอร์ เลเซอร์ เน้นการประเมินก่อนทำ ข้อมูลชัดเจน และความปลอดภัย เพื่อผลลัพธ์ที่ดูเป็นธรรมชาติ",
  openGraph: {
    title: "คลินิกความงามพรีเมียม | ปรึกษาอย่างมั่นใจ",
    description:
      "โบท็อกซ์ ฟิลเลอร์ เลเซอร์ โดยเน้นการประเมินก่อนทำและความปลอดภัย (ข้อมูลสมมติ)",
    url: site.url,
  },
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="content">
        {/* JSON-LD: Clinic + Doctor + FAQ (static, SEO-friendly) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: toJsonLd(getClinicJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: toJsonLd(getDoctorJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: toJsonLd(getFaqJsonLd(faqItems.map((f) => ({ question: f.question, answer: f.answer })))),
          }}
        />

        <Hero />
        <Services />
        <WhyUs />
        <BeforeAfterDisclaimer />
        <Doctor />
        <Testimonials />
        <PricingTeaser />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
