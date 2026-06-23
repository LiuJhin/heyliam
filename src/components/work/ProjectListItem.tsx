type ProjectListItemProps = {
  accent: string;
  category: string;
  index: string;
  name: string;
  summary: string;
  year: string;
};

export function ProjectListItem({
  accent,
  category,
  index,
  name,
  summary,
  year,
}: ProjectListItemProps) {
  return (
    <article className="grid gap-8 border-t border-black/10 py-8 lg:grid-cols-[9rem_minmax(0,1fr)_20rem] lg:items-center lg:py-10">
      <div className="space-y-3">
        <p className="text-xs tracking-[0.22em] text-black/40 uppercase">
          {index}
        </p>
        <p className="text-xs leading-6 text-black/56">{category}</p>
      </div>

      <div className="space-y-4">
        <div className="flex items-start justify-between gap-6">
          <h3 className="balance-text text-3xl font-medium tracking-tight text-black sm:text-4xl lg:text-[3.25rem]">
            {name}
          </h3>
          <span className="hidden text-sm text-black/45 sm:block">{year}</span>
        </div>
        <p className="max-w-2xl text-base leading-8 text-black/62">{summary}</p>
      </div>

      <div
        className="relative h-44 overflow-hidden rounded-[1.75rem] border border-black/[0.08] bg-white/80"
        style={{ backgroundColor: accent }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.8),transparent_38%)]" />
        <div className="absolute -bottom-10 left-6 h-32 w-32 rounded-full border border-black/10 bg-white/40" />
        <div className="absolute right-6 top-6 h-24 w-24 rounded-full border border-black/10 bg-black/5" />
        <div className="absolute bottom-6 right-6 text-xs uppercase tracking-[0.24em] text-black/45">
          Preview
        </div>
      </div>
    </article>
  );
}
