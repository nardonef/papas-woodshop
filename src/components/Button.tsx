import Link from "next/link";

const variants = {
  gold: "border border-gold bg-gold px-6 py-3 text-ink hover:border-gold-deep hover:bg-gold-deep",
  green: "border border-green bg-green px-6 py-3 text-cream hover:border-green-deep hover:bg-green-deep",
  outline: "border border-ink px-6 py-3 text-ink hover:bg-ink hover:text-cream",
  outlineLight: "border border-cream/60 px-6 py-3 text-cream hover:bg-cream/10",
  outlineGold: "border border-gold px-6 py-3 text-cream hover:bg-gold/15",
  text: "border-b border-current pb-1",
} as const;

type Variant = keyof typeof variants;

export function buttonClass(variant: Variant = "gold", className = "") {
  return `inline-flex items-center justify-center text-[15px] font-medium transition-[color,background-color,border-color,transform] duration-150 ease-out active:scale-[.98] ${variants[variant]} ${className}`;
}

type Props = {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
};

export function Button({ href, variant = "gold", className = "", children }: Props) {
  const cls = buttonClass(variant, className);
  return href.startsWith("/") ? (
    <Link href={href} className={cls}>{children}</Link>
  ) : (
    <a href={href} className={cls}>{children}</a>
  );
}
