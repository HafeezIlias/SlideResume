import { Slide } from "./Slide.jsx";
import nursyasyaImg from "../assets/example-nursyasya.png";

export function Slide08ExampleHCC({ active, footer }) {
  return (
    <Slide active={active} footer={footer}>
      <p className="eyebrow">EXAMPLE RESUME · HCC EDITION</p>
      <h2 style={{ fontSize: 40, marginBottom: 14 }}>Software &amp; mobile focus</h2>
      <div className="resume-split">
        <div className="resume-paper">
          <img src={nursyasyaImg} alt="Nursyasya Aina's software resume" />
        </div>
        <ul className="why-list">
          <li>
            <strong>Clear contact line</strong> — email, LinkedIn, GitHub, and
            portfolio in the body (not the header).
          </li>
          <li>
            <strong>Focused summary</strong> — CGPA, specialisation, and the
            exact internship window she's seeking.
          </li>
          <li>
            <strong>Projects show impact</strong> — each lists what was built
            and the tech stack used.
          </li>
          <li>
            <strong>Skills mirror the role</strong> — languages, frameworks, and
            tools an employer searches for.
          </li>
          <li>
            <strong>Tidy white space</strong> — scannable in seconds, one
            consistent font throughout.
          </li>
        </ul>
      </div>
    </Slide>
  );
}
