"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { sidebarLinks } from "@/constants";
import { cn } from "@/lib/utils";

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-20 border-b border-gray-200 bg-white md:hidden">
      <div className="flex items-center justify-between px-5 py-3">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/icons/logo.svg" width={28} height={28} alt="Horizon logo" />
          <span className="font-ibm-plex-serif text-xl font-bold text-black-1">Horizon</span>
        </Link>
        <button aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <Image src="/icons/hamburger.svg" width={30} height={30} alt="" />
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 px-4 pb-4">
          {sidebarLinks.map((item) => (
            <Link
              key={item.label}
              href={item.route}
              onClick={() => setOpen(false)}
              className={cn(
                "rounded-lg p-3 font-semibold",
                pathname === item.route ? "bg-bank-gradient text-white" : "text-black-2"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
