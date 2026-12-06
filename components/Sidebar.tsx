"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { sidebarLinks } from "@/constants";
import { cn } from "@/lib/utils";
import { demoUser } from "@/lib/demo-data";

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="sticky left-0 top-0 hidden h-screen w-[270px] flex-col justify-between border-r border-gray-200 bg-white p-6 md:flex">
      <nav className="flex flex-col gap-3">
        <Link href="/" className="mb-8 flex items-center gap-2">
          <Image src="/icons/logo.svg" width={34} height={34} alt="Horizon logo" />
          <h1 className="font-ibm-plex-serif text-[26px] font-bold text-black-1">Horizon</h1>
        </Link>
        {sidebarLinks.map((item) => {
          const active = pathname === item.route;
          return (
            <Link
              key={item.label}
              href={item.route}
              className={cn(
                "flex items-center gap-4 rounded-lg p-3 text-base font-semibold text-black-2",
                active ? "bg-bank-gradient text-white" : "hover:bg-sky-1"
              )}
            >
              <Image
                src={item.imgURL}
                alt=""
                width={22}
                height={22}
                className={cn(active && "brightness-[3] invert-0")}
              />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="flex items-center gap-3 border-t border-gray-200 pt-5">
        <div className="flex size-10 items-center justify-center rounded-full bg-gray-200 text-lg font-bold text-blue-700">
          {demoUser.firstName[0]}
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <p className="truncate text-sm font-semibold text-gray-700">
            {demoUser.firstName} {demoUser.lastName}
          </p>
          <p className="truncate text-xs text-gray-500">{demoUser.email}</p>
        </div>
        <Link href="/sign-in" aria-label="Sign out">
          <Image src="/icons/logout.svg" width={20} height={20} alt="" />
        </Link>
      </div>
    </aside>
  );
}
