import { Scallop } from "./Dividers";
import { Mandala } from "./Mandala";

// Gold header band for sub-pages, with mandala watermark and petal-scallop edge.
export function PageHead({ bn, en, lead }: { bn: string; en: string; lead: string }) {
  return (
    <header className="hero page-head">
      <Mandala className="hero__mandala" />
      <div className="container hero__content">
        <h1>
          <span lang="bn" style={{ display: "block" }}>{bn}</span>
          <span className="hero__en">{en}</span>
        </h1>
        <p>{lead}</p>
      </div>
      <Scallop />
    </header>
  );
}
