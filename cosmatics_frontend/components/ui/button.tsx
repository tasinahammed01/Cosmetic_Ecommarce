import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "outline" | "light" };
const styles = "focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 text-[.78rem] font-bold tracking-[.08em] uppercase transition duration-300";
const variants = {
  primary: "bg-accent text-white hover:bg-accent-dark",
  outline: "border border-ink/20 text-ink hover:border-ink hover:bg-white/35",
  light: "bg-white text-ink hover:bg-white/85",
};

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return <button className={cn(styles, variants[variant], className)} {...props} />;
}
export function ButtonLink({ href, children, className, variant = "primary" }: React.PropsWithChildren<{ href: string; className?: string; variant?: keyof typeof variants }>) {
  return <Link href={href} className={cn(styles, variants[variant], className)}>{children}</Link>;
}
