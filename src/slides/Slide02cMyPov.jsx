import { Slide } from "./Slide.jsx";

export function Slide02cMyPov({ active, footer }) {
  return (
    <Slide active={active} footer={footer}>
      <div className="eyebrow">MY POV · UNI vs THE REAL WORLD</div>
      <h2 style={{ marginBottom: 12, fontSize: 46 }}>
        Does what you learn at uni{" "}
        <span className="accent-text">actually relate?</span>
      </h2>
      <p className="lead" style={{ marginBottom: 0, fontSize: 19 }}>
        This is my POV — from a Big 4 firm, as a vendor in Deloitte's solution
        department. Join a different company and you may get a totally different
        experience.
      </p>
      <div className="pov-body">
        <div className="two-col" style={{ flex: "0 0 auto" }}>
          <div className="card reveal" style={{ "--d": "0.05s" }}>
            <div className="card-title">The tech is moving fast</div>
            <div className="card-body">
              A lot of IT is now integrating with AI. Emerging tech doesn't wait
              — the learning curve is steep, the pace is fast, and uni gives you
              the foundation, not the finish line.
            </div>
          </div>
          <div className="card accent reveal" style={{ "--d": "0.15s" }}>
            <div className="card-title">The working culture</div>
            <div className="card-body">
              Punctual and fast-paced. Everyone around you is an expert — you
              learn and you ask, but you won't be spoon-fed. And the best part:
              your ideas are genuinely heard.
            </div>
          </div>
        </div>
        <div className="chips" style={{ justifyContent: "center" }}>
          <span className="chip reveal" style={{ "--d": "0.25s" }}>AI integration</span>
          <span className="chip reveal" style={{ "--d": "0.30s" }}>Fast-paced</span>
          <span className="chip reveal" style={{ "--d": "0.35s" }}>Steep learning curve</span>
          <span className="chip reveal" style={{ "--d": "0.40s" }}>Ask, don't wait to be spoon-fed</span>
          <span className="chip reveal" style={{ "--d": "0.45s" }}>Your ideas are heard</span>
        </div>
      </div>
    </Slide>
  );
}
