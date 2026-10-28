import Image from "next/image";
import { links, nav } from "@/lib/content";
import { Chat, Instagram, Mail, Youtube } from "./icons";
import ToTopLink from "./ToTopLink";

const socials = [
  { href: `mailto:${links.email}`, label: "Email", Icon: Mail },
  { href: links.whatsapp, label: "WhatsApp", Icon: Chat },
  { href: links.instagram, label: "Instagram", Icon: Instagram },
  { href: links.youtube, label: "YouTube", Icon: Youtube },
];

export default function Footer() {
  return (
    <footer id="site-footer" className="px-[var(--gutter)] pt-[calc(var(--gap)/2)] pb-[var(--gutter)]">
      <div className="tile flex flex-col gap-4 bg-olive-deep px-[var(--pad)] py-[clamp(18px,2.6vh,30px)] text-cream lg:gap-6">
        <div className="grid gap-4 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-8">
          <ToTopLink className="flex items-center gap-3 justify-self-start" aria-label="Purna Yoga Bali, back to top">
            <Image src="/images/brand/logo.webp" alt="" width={56} height={56} className="size-12 lg:size-14" />
            <span className="text-[20px] leading-none lg:text-[22px]">Purna Yoga Bali</span>
          </ToTopLink>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-[clamp(16px,1.9vw,34px)] gap-y-2 lg:justify-self-center">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="nav-link text-cream/90 hover:text-cream">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex gap-2">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener"
                aria-label={label}
                className="grid size-11 place-items-center rounded-full border border-cream/25 transition-colors hover:bg-gold hover:text-ink"
              >
                <Icon className="size-[18px]" />
              </a>
            ))}
          </div>
        </div>
        <div className="flex justify-between gap-4 border-t border-cream/15 pt-3 text-[14px] text-cream/65 lg:pt-4">
          <p>© 2026 Purna Yoga Bali</p>
          <p className="hidden sm:block">Ashtanga yoga retreats, teacher trainings & online courses</p>
        </div>
      </div>
    </footer>
  );
}
