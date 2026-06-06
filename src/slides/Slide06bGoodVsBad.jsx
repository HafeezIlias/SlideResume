import { Slide } from "./Slide.jsx";
import compareImg from "../assets/good-vs-bad-resume.png";

export function Slide06bGoodVsBad({ active, footer }) {
  return (
    <Slide active={active} footer={footer}>
      <p className="eyebrow">SPOT THE DIFFERENCE</p>
      <h2 style={{ fontSize: 40, marginBottom: 14 }}>Good vs bad resume</h2>
      <div className="resume-split" style={{ gridTemplateColumns: "1.5fr 1fr", alignItems: "center" }}>
        <div className="resume-paper" style={{ alignItems: "center" }}>
          <img
            src={compareImg}
            alt="A colorful two-column resume marked wrong next to a clean single-column resume marked correct"
            style={{ height: "auto", width: "100%", maxHeight: "100%" }}
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div className="card" style={{ borderColor: "#f1c5bd" }}>
            <div className="card-title">
              <span style={{ color: "#d33" }}>✗</span> The bad one
            </div>
            <div className="card-body">
              Two columns, a photo, colored sidebars, and icons. It looks pretty
              but confuses the ATS — the parser scrambles or drops half of it.
            </div>
          </div>
          <div className="card accent">
            <div className="card-title">
              <span style={{ color: "#1f9d57" }}>✓</span> The good one
            </div>
            <div className="card-body">
              Single column, black text, standard headers, and clear sections.
              Easy for both the software and the recruiter to read top to bottom.
            </div>
          </div>
          <p className="lead" style={{ fontSize: 17 }}>
            Pretty templates fail 30–60% of ATS parsers. Boring and readable
            wins.
          </p>
        </div>
      </div>
    </Slide>
  );
}
