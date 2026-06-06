import { Slide } from "./Slide.jsx";

export function Slide05BestDo({ active, footer }) {
  return (
    <Slide active={active} footer={footer}>
      <p className="eyebrow">RESUME BEST PRACTICES</p>
      <h2>
        Do <span className="accent-text">this</span>
      </h2>
      <ul className="clean do">
        <li>
          <strong>Single-column layout</strong> — the only ATS-safe choice.
        </li>
        <li>
          <strong>Universal fonts</strong> — Arial, Calibri, Garamond at
          10–12pt.
        </li>
        <li>
          <strong>Breathing room</strong> — keep 30–40% white space.
        </li>
        <li>
          <strong>Standard headers</strong> — Experience, Education, Skills.
        </li>
        <li>
          <strong>Quantify achievements</strong> — verb + task + result ("cut
          load time by 28%").
        </li>
        <li>
          <strong>Match the role</strong> — mirror the job-description keywords.
        </li>
      </ul>
    </Slide>
  );
}
