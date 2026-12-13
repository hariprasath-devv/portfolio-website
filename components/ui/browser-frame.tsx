/** Browser-window mockup (traffic lights + title/URL bar) around a screenshot. */
export function BrowserFrame({
  title,
  href,
  children,
}: {
  title: string;
  href: string | null;
  children: React.ReactNode;
}) {
  return (
    <figure className="group glass relative overflow-hidden rounded-2xl shadow-[0_40px_100px_-40px_var(--accent)] transition-transform duration-500 hover:-translate-y-1">
      <figcaption className="border-border bg-card-strong flex items-center gap-4 border-b px-4 py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </span>
        <span className="text-muted truncate font-mono text-xs">{title}</span>
        {href ? (
          <span className="bg-card text-muted ml-auto hidden truncate rounded-md px-3 py-1 font-mono text-[0.65rem] sm:block">
            {href.replace(/^https?:\/\//, "").replace(/\/$/, "")}
          </span>
        ) : null}
      </figcaption>
      <div className="relative aspect-[16/10] overflow-hidden">
        {children}
        <div
          className="from-background/40 pointer-events-none absolute inset-0 bg-gradient-to-t to-transparent"
          aria-hidden="true"
        />
      </div>
    </figure>
  );
}
