import { Slide } from "./Slide.jsx";

export function Slide02bMyRole({ active, footer }) {
  return (
    <Slide active={active} footer={footer}>
      <p className="eyebrow">MY ROLE · WHAT I ACTUALLY DO</p>
      <h2 style={{ marginBottom: 32 }}>
        Software Developer on a <span className="accent-text">live migration</span>
      </h2>
      <div className="split">
        <div className="content" style={{ gap: 16, justifyContent: "center" }}>
          <div className="card reveal" style={{ "--d": "0.05s" }}>
            <div className="card-title">The project</div>
            <div className="card-body">
              An ongoing international project migrating a crucial telco system
              in Thailand — moving a legacy platform to the cloud and modern
              enterprise SaaS solutions.
            </div>
          </div>
          <div className="card accent reveal" style={{ "--d": "0.15s" }}>
            <div className="card-title">My two roles</div>
            <div className="card-body">
              <strong>Backend Developer</strong> — building and integrating the
              services behind the system.
              <br />
              <strong>Proof of Concept (POC)</strong> — prototyping and
              validating integrations before full rollout.
            </div>
          </div>
        </div>
        <div className="content" style={{ justifyContent: "center" }}>
          <div className="card-title" style={{ marginBottom: 14 }}>
            Lots of integration
          </div>
          <div className="chips">
            <span className="chip reveal" style={{ "--d": "0.25s" }}>Smart card</span>
            <span className="chip reveal" style={{ "--d": "0.30s" }}>SIM card</span>
            <span className="chip reveal" style={{ "--d": "0.35s" }}>IoT</span>
            <span className="chip reveal" style={{ "--d": "0.40s" }}>SKY API</span>
            <span className="chip reveal" style={{ "--d": "0.45s" }}>Phoenix API</span>
            <span className="chip reveal" style={{ "--d": "0.50s" }}>FBB</span>
            <span className="chip reveal" style={{ "--d": "0.55s" }}>Pegasus</span>
            <span className="chip reveal" style={{ "--d": "0.60s" }}>Enterprise SaaS</span>
            <span className="chip reveal" style={{ "--d": "0.65s" }}>Cloud</span>
          </div>
        </div>
      </div>
    </Slide>
  );
}
