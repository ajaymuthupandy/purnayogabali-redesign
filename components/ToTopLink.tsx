"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { scrollToTarget } from "@/lib/scroll";

/** Logo link: back to the very top of the page, so the header and hero show together. */
export default function ToTopLink({ onClick, ...rest }: Omit<ComponentProps<typeof Link>, "href">) {
  const go = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    e.preventDefault();
    scrollToTarget(0);
    history.replaceState(null, "", "/");
  };
  return <Link href="/" onClick={go} {...rest} />;
}
