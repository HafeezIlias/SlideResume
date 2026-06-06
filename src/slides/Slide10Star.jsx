import { Slide } from "./Slide.jsx";

export function Slide10Star({ active, footer }) {
  return (
    <Slide active={active} footer={footer}>
      <p className="eyebrow">BEHAVIORAL QUESTIONS</p>
      <h2>
        The <span className="accent-text">STAR</span> Method
      </h2>
      <p className="lead">
        Structure every "tell me about a time…" answer in 1–2 minutes.
      </p>
      <div className="two-col">
        <div className="card">
          <div className="card-title">S — Situation</div>
          <div className="card-body">
            Set the context briefly (about 20%). Just enough to make the story
            make sense.
          </div>
        </div>
        <div className="card">
          <div className="card-title">T — Task</div>
          <div className="card-body">
            State your specific goal or responsibility (about 10%).
          </div>
        </div>
        <div className="card">
          <div className="card-title">A — Action</div>
          <div className="card-body">
            Spend ~60% here: the steps YOU personally took. Use "I", not "we".
          </div>
        </div>
        <div className="card">
          <div className="card-title">R — Result</div>
          <div className="card-body">
            The outcome — quantify it, and add what you learned (about 10%).
          </div>
        </div>
      </div>
    </Slide>
  );
}
