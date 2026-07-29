import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { navigation } from "@/data/navigation";

export function DesktopNavigation() {
  return (
    <nav aria-label="Primary navigation" className="hidden lg:block">
      <ul className="flex items-center justify-center gap-7">
        {navigation.map((item) => (
          <li key={item.label}>
            <Link href={item.href} className="focus-ring group flex min-h-11 items-center gap-1 text-[.76rem] font-bold uppercase tracking-[.1em] text-ink/75 transition hover:text-accent">
              {item.label}{["Makeup", "Skin Care", "Brands"].includes(item.label) && <ChevronDown className="size-3 transition group-hover:rotate-180" />}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
