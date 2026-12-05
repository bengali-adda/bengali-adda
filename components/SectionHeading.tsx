import { Flourish } from "./Dividers";

type Props = {
  bn: string;
  en: string;
  center?: boolean;
  as?: "h1" | "h2";
  id?: string;
};

// Bengali line large, English sub-line in spaced caps, alpana flourish (DESIGN.md §6).
export function SectionHeading({ bn, en, center, as: Tag = "h2", id }: Props) {
  return (
    <div className={`sh${center ? " sh--center" : ""}`}>
      <Tag id={id} style={{ margin: 0 }}>
        <span className="sh__bn" lang="bn">{bn}</span>
        <span className="sh__en">{en}</span>
      </Tag>
      <Flourish />
    </div>
  );
}
