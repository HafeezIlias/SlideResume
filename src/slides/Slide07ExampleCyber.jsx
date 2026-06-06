import { Slide } from "./Slide.jsx";
import harrazImg from "../assets/example-harraz.png";

export function Slide07ExampleCyber({ active, footer }) {
  return (
    <Slide active={active} footer={footer}>
      <p className="eyebrow">EXAMPLE RESUME · CYBER EDITION</p>
      <h2 style={{ fontSize: 40, marginBottom: 14 }}>A good resume in action</h2>
      <div className="resume-split">
        <div className="resume-paper">
          <img src={harrazImg} alt="Harraz Amsyar's cybersecurity resume" />
        </div>
        <ul className="why-list">
          <li>
            <strong>Single column, clean structure</strong> — easy for an ATS to
            parse top to bottom.
          </li>
          <li>
            <strong>Strong summary up top</strong> — states the target role
            (offensive security intern) in the first lines.
          </li>
          <li>
            <strong>Skills grouped by category</strong> — recon, web
            exploitation, forensics; mirrors job keywords.
          </li>
          <li>
            <strong>Achievements with proof</strong> — CTF placements,
            certifications, and real projects.
          </li>
          <li>
            <strong>Consistent dates &amp; system fonts</strong> — no graphics,
            no clip art, no tables.
          </li>
        </ul>
      </div>
    </Slide>
  );
}
