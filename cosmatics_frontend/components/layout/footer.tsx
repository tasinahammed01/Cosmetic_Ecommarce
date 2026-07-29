import Link from "next/link";
import { Camera, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";

const groups = [
  { title: "Shop", links: [["New arrivals", "/new"], ["Makeup", "/makeup"], ["Skin care", "/skin-care"], ["K-Beauty", "/k-beauty"], ["Offers", "/offers"]] },
  { title: "Customer care", links: [["Contact us", "/contact"], ["Delivery & returns", "/delivery"], ["Authenticity", "/authenticity"], ["FAQs", "/faq"], ["Track order", "/track-order"]] },
] as const;

export function Footer() {
  return (
    <footer className="bg-[#2f2321] text-[#f8f2ec]">
      <Container className="py-14 sm:py-20">
        <div className="grid gap-12 border-b border-white/15 pb-14 md:grid-cols-2 lg:grid-cols-[1.4fr_.7fr_.8fr_1fr]">
          <div><p className="font-serif text-4xl font-semibold">Tasnuhaa</p><p className="mt-5 max-w-sm text-sm leading-7 text-white/65">Authentic beauty, selected with a discerning eye and delivered with care across Bangladesh.</p><div className="mt-6 flex gap-2"><a href="#" aria-label="Instagram" className="focus-ring grid size-11 place-items-center rounded-full border border-white/20 hover:bg-white/10"><Camera className="size-4" /></a><a href="#" aria-label="Facebook" className="focus-ring grid size-11 place-items-center rounded-full border border-white/20 hover:bg-white/10"><MessageCircle className="size-4" /></a></div></div>
          {groups.map((group) => <div key={group.title}><h2 className="eyebrow text-white/50">{group.title}</h2><ul className="mt-5 space-y-3">{group.links.map(([label, href]) => <li key={label}><Link className="focus-ring text-sm text-white/75 transition hover:text-white" href={href}>{label}</Link></li>)}</ul></div>)}
          <div><h2 className="eyebrow text-white/50">Talk to us</h2><div className="mt-5 space-y-4 text-sm text-white/75"><a href="tel:+8801700000000" className="focus-ring flex items-center gap-3"><Phone className="size-4" />+880 1700 000 000</a><a href="mailto:hello@tasnuhaa.com" className="focus-ring flex items-center gap-3"><Mail className="size-4" />hello@tasnuhaa.com</a><p className="flex items-start gap-3"><MapPin className="mt-1 size-4 shrink-0" />Dhaka, Bangladesh<br />Sat–Thu, 10am–8pm</p></div></div>
        </div>
        <div className="flex flex-col gap-6 pt-7 text-[.68rem] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Tasnuhaa. All rights reserved.</p>
          <div className="flex flex-wrap gap-2"><span className="rounded border border-white/15 px-2.5 py-1">Visa</span><span className="rounded border border-white/15 px-2.5 py-1">Mastercard</span><span className="rounded border border-white/15 px-2.5 py-1">bKash</span><span className="rounded border border-white/15 px-2.5 py-1">Nagad</span><span className="rounded border border-white/15 px-2.5 py-1">Cash on delivery</span></div>
          <div className="flex gap-5"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div>
        </div>
      </Container>
    </footer>
  );
}
