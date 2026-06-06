import { Slide } from "./Slide.jsx";

export function Slide02ResumeCV({ active, footer }) {
  return (
    <Slide active={active} footer={footer}>
      <div className="eyebrow">THE BASICS</div>
      <h2>What is a Resume & CV?</h2>
      <div className="two-col">
        <div className="card">
          <div className="card-title">Resume</div>
          <div className="card-body">
            A short, targeted marketing document (1–2 pages) tailored to a
            specific job. You include only your most relevant achievements — not
            your whole history.
          </div>
        </div>
        <div className="card">
          <div className="card-title">CV (Curriculum Vitae)</div>
          <div className="card-body">
            Latin for "course of life." A full, comprehensive record of your
            academic and professional history. No length limit; used for
            academic, research, and medical roles.
          </div>
        </div>
      </div>
    </Slide>
  );
}
