import { Slide } from "./Slide.jsx";

export function Slide01Title({ active, footer }) {
  return (
    <Slide dark center active={active} footer={footer}>
      <div className="eyebrow">INTERN SHARING SESSION</div>
      <h1>Intern Sharing for ALL</h1>
      <p className="lead">
        Everything I learned about resumes, ATS, interviews, and thriving as an
        intern — in one session.
      </p>
      <p className="accent-text">@hafeezilias</p>
    </Slide>
  );
}
