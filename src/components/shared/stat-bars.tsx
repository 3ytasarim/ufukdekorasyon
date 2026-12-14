/** Yüzde çubukları (görünür olunca dolar). İsteğe bağlı karşılaştırma işareti. */
export function StatBars({ title, labels, values, compare, compareLabel }: { title: string; labels: readonly string[]; values: readonly number[]; compare?: readonly number[]; compareLabel?: string }) {
  return (
    <div className="mt-6">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted">{title}</p>
      <ul className="space-y-3">
        {labels.map((l, i) => (
          <li key={l}>
            <div className="mb-1 flex justify-between text-sm">
              <span>{l}</span>
              <span className="font-semibold tabular-nums">%{values[i]}{compare && <span className="ml-1.5 font-normal text-muted">({compareLabel} %{compare[i]})</span>}</span>
            </div>
            <div className="relative h-2.5 overflow-hidden rounded-full bg-stone">
              <div data-reveal className="bar-fill h-full rounded-full bg-gradient-to-r from-primary-strong to-primary" style={{ "--bar": `${values[i]}%`, "--reveal-i": i } as React.CSSProperties} />
              {compare && <span aria-hidden="true" className="absolute inset-y-0 w-0.5 bg-foreground/60" style={{ left: `${compare[i]}%` }} />}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
