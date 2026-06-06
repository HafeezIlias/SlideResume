import { Slide } from "./Slide.jsx";
import farhanImg from "../assets/example-farhan.png";

export function Slide08bExampleFarhan({ active, footer }) {
  return (
    <Slide active={active} footer={footer}>
      <p className="eyebrow">EXAMPLE RESUME · HCC EDITION</p>
      <h2 style={{ fontSize: 40, marginBottom: 14 }}>UI/UX &amp; frontend focus</h2>
      <div className="resume-split">
        <div className="resume-paper">
          <img src={farhanImg} alt="Tuan Farhan's UI/UX resume" />
        </div>
        <ul className="why-list">
          <li>
            <strong>Targeted positioning</strong> — clearly states a frontend /
            UI-UX internship goal and start date.
          </li>
          <li>
            <strong>Achievements lead with results</strong> — awards, medals,
            and competition placements with context.
          </li>
          <li>
            <strong>Quantified work</strong> — e.g. "designed and executed 63
            test cases" instead of vague duties.
          </li>
          <li>
            <strong>Logical sections</strong> — Education, Skills, Achievements,
            Projects, Leadership, References.
          </li>
          <li>
            <strong>ATS-safe formatting</strong> — single column, standard
            headers, no decorative graphics.
          </li>
        </ul>
      </div>
    </Slide>
  );
}
