import { Slide } from "./Slide.jsx";

const stages = [
  {
    num: "01",
    title: "Resume Screening",
    body: "Your application and resume are reviewed and shortlisted.",
  },
  {
    num: "02",
    title: "Technical Assessment",
    body: "An online technical assessment to test your coding and problem-solving.",
  },
  {
    num: "03",
    title: "HR Interview",
    body: "A conversation about your background, motivation, and culture fit.",
  },
  {
    num: "04",
    title: "Technical Interview",
    body: "A face-to-face technical round with the team to go deeper.",
  },
];

export function Slide09bDeloitteStages({ active, footer }) {
  return (
    <Slide active={active} footer={footer}>
      <p className="eyebrow">MY EXPERIENCE · DELOITTE TECHNOLOGY</p>
      <h2 style={{ marginBottom: 8 }}>
        The <span className="accent-text">4 stages</span> I went through
      </h2>
      <p className="lead" style={{ marginBottom: 22, fontSize: 19 }}>
        The hiring process for my Software Developer role.
      </p>
      <ol className="timeline">
        {stages.map((s, i) => (
          <li
            className="tl-step reveal"
            key={s.num}
            style={{ "--d": `${0.1 * i}s` }}
          >
            <div className="tl-marker">
              <span className="tl-dot">{s.num}</span>
            </div>
            <div className="tl-content">
              <div className="tl-title">{s.title}</div>
              <div className="tl-body">{s.body}</div>
            </div>
          </li>
        ))}
      </ol>
    </Slide>
  );
}
