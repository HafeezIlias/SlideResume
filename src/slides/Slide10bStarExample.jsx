import { Slide } from "./Slide.jsx";

export function Slide10bStarExample({ active, footer }) {
  return (
    <Slide active={active} footer={footer}>
      <p className="eyebrow">BEHAVIORAL QUESTIONS</p>
      <h2 style={{ fontSize: 40, marginBottom: 6 }}>
        STAR in <span className="accent-text">action</span>
      </h2>
      <p className="lead" style={{ marginBottom: 16, fontSize: 18 }}>
        "Tell me about a time you faced a problem in a team."
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div className="star-row">
          <span className="star-tag">S</span>
          <p>
            <strong>Situation —</strong> "In my final-year group project, we were
            building a mobile app, but one teammate stopped delivering their part
            two weeks before the deadline."
          </p>
        </div>
        <div className="star-row">
          <span className="star-tag">T</span>
          <p>
            <strong>Task —</strong> "As the team lead, I had to get the project
            back on track without missing our submission date."
          </p>
        </div>
        <div className="star-row">
          <span className="star-tag">A</span>
          <p>
            <strong>Action —</strong> "I spoke with him privately, found he was
            overloaded, and re-assigned tasks to match each person's strengths. I
            took on the Firebase integration myself and set up daily check-ins."
          </p>
        </div>
        <div className="star-row accent">
          <span className="star-tag">R</span>
          <p>
            <strong>Result —</strong> "We submitted on time and scored an A. I
            learned that checking in early prevents small issues from becoming
            big ones."
          </p>
        </div>
      </div>
    </Slide>
  );
}
