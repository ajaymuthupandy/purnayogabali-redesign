import ParallaxImage from "./ParallaxImage";
import type { CSSProperties } from "react";
import { contact, links } from "@/lib/content";
import NewsletterForm from "./NewsletterForm";
import ScrollIn from "./ScrollIn";
import StorySection from "./StorySection";
import { Arrow, Chat, Instagram, Mail, Pin, Youtube } from "./icons";

const rows = [
  { icon: Mail, label: links.email, href: `mailto:${links.email}` },
  { icon: Chat, label: "Let's chat on WhatsApp", href: links.whatsapp },
  { icon: Instagram, label: "@purnayogabali", href: links.instagram },
  { icon: Youtube, label: "Purna Yoga Bali on YouTube", href: links.youtube },
  { icon: Pin, label: "Bali, Indonesia", href: "" },
];

export default function Contact() {
  return (
    <StorySection id="contact" className="section frame frame--last">
      <div className="bento grid grid-cols-1 gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-12">
        <ScrollIn reveal="left" range={[0, 0.75]} className="tile pad flex flex-col gap-5 bg-sand text-olive-deep sm:col-span-2 lg:col-span-5">
          <div className="flex flex-col gap-2">
            <h2 className="t-h2">{contact.title}</h2>
            <p className="text-olive">{contact.line}</p>
          </div>
          <ul className="flex flex-col lg:flex-1">
            {rows.map(({ icon: Icon, label, href }) => (
              <li key={label} className="flex flex-1 flex-col justify-center">
                {href ? (
                  <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener" className="group flex min-h-11 items-center gap-4 py-[clamp(3px,0.6vh,8px)]">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-cream text-olive transition-all duration-300 group-hover:-rotate-6 group-hover:bg-gold group-hover:text-ink">
                      <Icon className="size-5" />
                    </span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1">{label}</span>
                  </a>
                ) : (
                  <span className="flex min-h-11 items-center gap-4 py-[clamp(3px,0.6vh,8px)]">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-cream text-olive">
                      <Icon className="size-5" />
                    </span>
                    {label}
                  </span>
                )}
              </li>
            ))}
          </ul>
          <a href={links.calendly} target="_blank" rel="noopener" className="btn btn-olive self-start">
            Book a free call <Arrow />
          </a>
        </ScrollIn>

        <ScrollIn reveal="rise" range={[0.1, 0.85]} className="tile pad flex flex-col justify-between gap-6 bg-gold text-ink lg:col-span-4">
          <div className="flex flex-col gap-3">
            <h3 className="t-h2 max-w-[12ch]">{contact.newsletter.title}</h3>
            <p className="text-ink/75">{contact.newsletter.line}</p>
          </div>
          <span className="hidden min-h-0 flex-1 items-center justify-end lg:flex" aria-hidden>
            <span
              className="icon-mask size-[clamp(90px,min(10vw,18vh),170px)] text-olive-deep/35"
              style={{ "--icon": "url(/images/icons/pillar-1.avif)" } as CSSProperties}
            />
          </span>
          <NewsletterForm />
        </ScrollIn>

        <ScrollIn reveal="right" range={[0.2, 0.95]} className="tile aspect-[4/5] sm:aspect-auto lg:col-span-3">
          <ParallaxImage src={contact.image} alt="Rohil sitting in the jungle" sizes="(min-width: 1024px) 35vw, (min-width: 640px) 50vw, 100vw" />
        </ScrollIn>
      </div>
    </StorySection>
  );
}
