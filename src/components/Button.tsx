import Link from "next/link";

const variants = {
  gold: "bg-gold text-ink hover:bg-[color-mix(in_oklch,var(--color-gold),var(--color-cream)_25%)] px-[26px] py-[15px]",
  green: "bg-green text-cream hover:bg-green-deep px-[26px] py-[15px]",
  outline: "border border-ink text-ink hover:bg-ink hover:text-cream px-[26px] py-[14px]",
  outlineLight: "border border-cream/60 text-cream hover:border-cream hover:bg-cream/10 px-[26px] py-[15px]",
  outlineGold: "border border-gold text-cream hover:bg-gold hover:text-ink px-6 py-[13px] text-xs tracking-[.12em]",
  text: "border-b border-ink pb-1",
} as const;

type Props = {
  href: string;
  variant?: keyof typeof variants;
  className?: string;
  children: React.ReactNode;
};

export function Button({ href, variant = "gold", className = "", children }: Props) {
  const cls = `inline-block transition-colors duration-150 text-[13px] font-semibold uppercase tracking-[.1em] ${variants[variant]} ${className}`;
  return href.startsWith("/") ? (
    <Link href={href} className={cls}>{children}</Link>
  ) : (
    <a href={href} className={cls}>{children}</a>
  );
}
