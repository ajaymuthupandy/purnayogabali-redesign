"use client";

import { useState, type FormEvent } from "react";
import { links } from "@/lib/content";
import { Arrow } from "./icons";

/** No mail backend yet: the sign-up opens a pre-filled email to the studio. */
export default function NewsletterForm() {
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const body = `Please add me to the Purna Yoga newsletter.\n\nName: ${data.get("name")}\nEmail: ${data.get("email")}`;
    window.location.href = `mailto:${links.email}?subject=${encodeURIComponent("Newsletter sign-up")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  if (sent) {
    return <p className="text-[length:var(--fs-h3)] leading-snug">Thank you, we&rsquo;ll be in touch with our next newsletter.</p>;
  }

  const field =
    "min-h-12 w-full rounded-full border border-ink/20 bg-cream/70 px-5 text-[16px] text-ink placeholder:text-ink/50 outline-none transition-colors focus:border-ink focus:bg-cream";

  return (
    <form onSubmit={submit} className="flex flex-col gap-3">
      <label className="sr-only" htmlFor="nl-name">Name</label>
      <input id="nl-name" name="name" required autoComplete="name" placeholder="Name" className={field} />
      <label className="sr-only" htmlFor="nl-email">Email</label>
      <input id="nl-email" name="email" type="email" required autoComplete="email" placeholder="Email" className={field} />
      <button type="submit" className="btn btn-olive self-start">
        Send <Arrow />
      </button>
    </form>
  );
}
