import { Slide } from "./Slide.jsx";

export function Slide02AboutMe({ active, footer }) {
  return (
    <Slide active={active} footer={footer}>
      <div className="eyebrow">PANELIST · GET TO KNOW ME</div>
      <h2>
        Hi, I'm <span className="accent-text">Hafeez</span>
      </h2>
      <p className="lead">
        Software Developer Intern at Deloitte, under the Technology &amp;
        Transformation department — modernizing how businesses operate through
        technology.
      </p>
      <div className="two-col" style={{ marginTop: 28 }}>
        <div className="card">
          <div className="card-title">What I do</div>
          <div className="card-body">
            Full-stack development and system migration — moving entire legacy
            systems onto newer, more efficient platforms. Fully hands-on,
            technical work.
          </div>
        </div>
        <div className="card accent">
          <div className="card-title">My project</div>
          <div className="card-body">
            An international project based in Thailand: backend, integration, and
            a proof-of-concept migration for a telco system.
          </div>
        </div>
      </div>
    </Slide>
  );
}
