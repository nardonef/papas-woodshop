export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <div className="px-page mx-auto max-w-[1240px] pt-16 pb-12 sm:pt-24 sm:pb-16">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-3 max-w-[20ch] text-[clamp(40px,5.5vw,64px)] leading-[1.05] tracking-[-0.02em]">{title}</h1>
      <p className="mt-5 max-w-[60ch] text-lg text-ink-2">{children}</p>
    </div>
  );
}
