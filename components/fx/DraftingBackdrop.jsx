/**
 * The fixed drafting sheet behind every page: graph ruling that fades with
 * depth, plus the hairline sheet frame with registration corners. Purely
 * decorative and pointer-transparent; content layers sit above it.
 */
export default function DraftingBackdrop() {
  return (
    <>
      <div className="drafting-backdrop" aria-hidden="true" />
      <div className="sheet-frame" aria-hidden="true">
        <span className="sheet-corner sheet-corner--tl" />
        <span className="sheet-corner sheet-corner--tr" />
        <span className="sheet-corner sheet-corner--bl" />
        <span className="sheet-corner sheet-corner--br" />
      </div>
    </>
  );
}
