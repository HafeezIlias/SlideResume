import { Slide } from "./Slide.jsx";

export function Slide09Interview({ active, footer }) {
  return (
    <Slide active={active} footer={footer}>
      <p className="eyebrow">ACING THE INTERVIEW</p>
      <h2 style={{ marginBottom: 24 }}>Interview Tips</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 20,
        }}
      >
        <div className="card" style={{ padding: "22px 24px" }}>
          <div className="card-title">Research the company</div>
          <div className="card-body">
            Know their mission, products, and recent news. Be ready to answer:
            why this org, why this role, why you.
          </div>
        </div>
        <div className="card" style={{ padding: "22px 24px" }}>
          <div className="card-title">Pause and think</div>
          <div className="card-body">
            Take a breath and structure your answer before you speak. A 2-second
            pause beats a rambling answer.
          </div>
        </div>
        <div className="card" style={{ padding: "22px 24px" }}>
          <div className="card-title">Be truthful</div>
          <div className="card-body">
            Never lie. Recruiters see your full history, and honesty about gaps
            builds trust.
          </div>
        </div>
        <div className="card" style={{ padding: "22px 24px" }}>
          <div className="card-title">Attitude &amp; willingness</div>
          <div className="card-body">
            Skills got you the interview; attitude gets you the offer. Show
            you're eager to learn.
          </div>
        </div>
        <div
          className="card accent"
          style={{ padding: "22px 24px", gridColumn: "span 2" }}
        >
          <div className="card-title">Prepare a few projects</div>
          <div className="card-body">
            Have 2–3 projects ready to talk through — and host them (live link /
            GitHub) so they're real and easy to show.
          </div>
        </div>
      </div>
    </Slide>
  );
}
