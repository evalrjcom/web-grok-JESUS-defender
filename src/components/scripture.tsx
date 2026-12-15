export function Scripture({ refText, text }: { refText: string; text: string }) {
  return (
    <figure className="border-l-2 border-accent py-1 pl-4">
      <blockquote className="font-serif text-xl leading-snug text-fg italic">{text}</blockquote>
      <figcaption className="mt-2 text-sm text-muted">{refText}</figcaption>
    </figure>
  );
}
