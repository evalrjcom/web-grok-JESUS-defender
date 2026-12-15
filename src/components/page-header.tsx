export function PageHeader({
  kicker,
  title,
  lede,
}: {
  kicker: string;
  title: string;
  lede?: string;
}) {
  return (
    <header className="mb-8 max-w-prose">
      <p className="text-xs font-semibold tracking-widest text-accent uppercase">{kicker}</p>
      <h1 className="mt-2 font-serif text-4xl leading-tight font-medium text-balance text-fg">{title}</h1>
      {lede ? <p className="mt-3 text-lg leading-relaxed text-pretty text-muted">{lede}</p> : null}
    </header>
  );
}
