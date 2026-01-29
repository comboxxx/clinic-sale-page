import { site } from "./site";

export function toJsonLd(data: unknown) {
  return JSON.stringify(data, null, 0);
}

export function getClinicJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: site.name,
    url: site.url,
    description: site.description,
    telephone: site.phoneE164,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address,
      addressCountry: "TH",
    },
    openingHours: [site.hours],
  };
}

export function getDoctorJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "พญ. ชนากานต์ วัฒนศิริ (ข้อมูลสมมติ)",
    jobTitle: "แพทย์เวชปฏิบัติด้านความงาม (ข้อมูลสมมติ)",
    worksFor: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
    },
  };
}

export function getFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}

