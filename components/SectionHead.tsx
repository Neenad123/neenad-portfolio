import type { ReactNode } from "react";

type Props = {
  num: string;
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  id?: string;
};

export default function SectionHead({ num, label, title, lede, id }: Props) {
  return (
    <header className="sec-head" id={id}>
      <p className="label">
        <span className="num">{num}</span>
        <span className="bar" aria-hidden="true" />
        <span>{label}</span>
      </p>
      <div className="sec-head-row">
        <h2 className="h2">{title}</h2>
        {lede ? <p className="lede muted">{lede}</p> : null}
      </div>
    </header>
  );
}
