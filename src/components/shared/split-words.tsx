/** Başlığı kelimelere böler; globals.css [data-split] ile kelime kelime netleşir. */
export function SplitWords({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className="w" style={{ "--w": i + offset } as React.CSSProperties}>
          {w}
          {" "}
        </span>
      ))}
    </>
  );
}
