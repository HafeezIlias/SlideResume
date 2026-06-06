import { Slide } from "./Slide.jsx";

export function Slide12Closing({ active, footer }) {
  return (
    <Slide dark center active={active} footer={footer}>
      <p className="eyebrow">THAT'S A WRAP</p>
      <h1>Thank you!</h1>
      <p className="lead">
        Tailor your resume, beat the ATS, structure your stories with STAR, and
        show up as the intern who takes initiative.
      </p>
      <p>
        <span className="accent-text">@hafeezilias</span> — let's connect for
        Q&amp;A.
      </p>
    </Slide>
  );
}
