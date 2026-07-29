import { Container } from "@/components/ui/container";

export function AnnouncementBar() {
  return (
    <div className="bg-[#352725] py-2 text-[.67rem] font-semibold tracking-[.08em] text-[#fffaf5] sm:text-xs">
      <Container className="flex items-center justify-center gap-4 text-center sm:justify-between">
        <p>Free delivery in Dhaka on orders over ৳2,500</p>
        <p className="hidden sm:block">100% authentic beauty products</p>
      </Container>
    </div>
  );
}
