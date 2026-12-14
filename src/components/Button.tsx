import Link from "next/link";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap transition-[color,background-color,border-color,transform] duration-150 ease-out active:scale-[.98]";

const variants = {
  primary: "bg-rust text-card hover:bg-rust-deep",
  secondary: "border border-rule-strong bg-card text-ink hover:border-ink",
  onDark: "border border-night-rule text-card hover:border-card",
  link: "rounded-none underline decoration-rule-strong underline-offset-4 hover:decoration-rust",
} as const;

const sizes = { md: "h-12 px-5 text-[15px]", sm: "h-9 px-4 text-sm" } as const;

export type Variant = keyof typeof variants;

export function buttonClass(variant: Variant = "primary", size: keyof typeof sizes = "md", className = "") {
  return `${base} ${variant === "link" ? "" : sizes[size]} ${variants[variant]} ${className}`;
}

type Props = {
  href: string;
  variant?: Variant;
  size?: keyof typeof sizes;
  className?: string;
  children: React.ReactNode;
};

export function Button({ href, variant = "primary", size = "md", className = "", children }: Props) {
  const cls = buttonClass(variant, size, className);
  return href.startsWith("/") ? (
    <Link href={href} className={cls}>{children}</Link>
  ) : (
    <a href={href} className={cls}>{children}</a>
  );
}
