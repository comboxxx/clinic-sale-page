import { site } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

function LogoMark() {
  return (
    <span
      aria-hidden="true"
      className="grid h-9 w-9 place-items-center rounded-full border border-[color:var(--color-border)] bg-[color:var(--color-mint)] shadow-[var(--shadow-soft)]"
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Monogram A + leaf curve (minimal, premium) */}
        <path
          d="M12 3.25L4.9 20.75h2.25l1.55-3.9h6.6l1.55 3.9h2.25L12 3.25z"
          stroke="var(--color-sage)"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M9.55 14.9 12 8.85l2.45 6.05h-4.9z"
          fill="var(--color-sage)"
          fillOpacity="0.18"
        />
        <path
          d="M14.9 7.35c2.1-.25 3.85.55 4.85 1.75-2.1.25-3.85-.55-4.85-1.75z"
          fill="var(--color-sage)"
          fillOpacity="0.28"
        />
        <path
          d="M14.65 7.5c.55 1.6.15 3.2-1.05 4.4"
          stroke="var(--color-sage)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

const links: { href: string; label: string }[] = [
  { href: "#services", label: "บริการ" },
  { href: "#why-us", label: "ทำไมเลือกเรา" },
  { href: "#doctor", label: "แพทย์" },
  { href: "#pricing", label: "ราคา" },
  { href: "#faq", label: "คำถามที่พบบ่อย" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--color-border)] bg-white/80 backdrop-blur">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] rounded-full bg-white px-4 py-2 text-sm shadow-[var(--shadow-soft)]"
      >
        ข้ามไปยังเนื้อหา
      </a>
      <Container className="flex h-16 items-center justify-between">
        <div className="flex items-center gap-3">
          <LogoMark />
          <div className="leading-tight">
            <p className="text-sm font-semibold tracking-tight">{site.name}</p>
            <p className="text-xs text-black/60">Premium Aesthetic Clinic</p>
          </div>
        </div>

        <nav aria-label="เมนูหลัก" className="hidden md:block">
          <ul className="flex items-center gap-6 text-sm text-black/70">
            {links.map((l) => (
              <li key={l.href}>
                <a className="hover:text-black" href={l.href}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <ButtonLink
            href="#booking"
            variant="primary"
            className="whitespace-nowrap"
          >
            นัดปรึกษา
          </ButtonLink>
        </div>
      </Container>
    </header>
  );
}

