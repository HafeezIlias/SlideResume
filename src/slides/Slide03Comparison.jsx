import { Slide } from "./Slide.jsx";

export function Slide03Comparison({ active, footer }) {
  return (
    <Slide active={active} footer={footer}>
      <div className="eyebrow">SIDE BY SIDE</div>
      <h2>Resume vs CV at a glance</h2>
      <div className="two-col">
        <div className="col-stack">
          <span className="pill">RESUME</span>
          <ul className="clean">
            <li>
              <strong>Length:</strong> 1–2 pages
            </li>
            <li>
              <strong>Purpose:</strong> Win a specific job
            </li>
            <li>
              <strong>Content:</strong> Tailored highlights
            </li>
            <li>
              <strong>Used for:</strong> Corporate / industry roles
            </li>
          </ul>
        </div>
        <div className="col-stack">
          <span className="pill">CV</span>
          <ul className="clean">
            <li>
              <strong>Length:</strong> No limit, 2–10+ pages
            </li>
            <li>
              <strong>Purpose:</strong> Complete career record
            </li>
            <li>
              <strong>Content:</strong> Everything
            </li>
            <li>
              <strong>Used for:</strong> Academia, research, medicine
            </li>
          </ul>
        </div>
      </div>
    </Slide>
  );
}
