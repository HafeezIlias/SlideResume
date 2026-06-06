import { Slide } from "./Slide.jsx";

export function Slide04ATS({ active, footer }) {
  return (
    <Slide active={active} footer={footer}>
      <div className="eyebrow">GET PAST THE ROBOT</div>
      <h2 style={{ fontSize: 46, marginBottom: 10 }}>What is an ATS?</h2>
      <p className="lead" style={{ marginBottom: 16, fontSize: 18 }}>
        An Applicant Tracking System is recruitment software that collects,
        parses, and organizes every application into a searchable database.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div className="card" style={{ padding: "12px 22px" }}>
          <div className="card-title" style={{ marginBottom: 3 }}>
            How it works
          </div>
          <div className="card-body" style={{ fontSize: 15 }}>
            It scans your resume into structured data, indexes the keywords, and
            lets recruiters search, filter, and rank candidates — often before a
            human reads it.
          </div>
        </div>
        <div className="card" style={{ padding: "12px 22px" }}>
          <div className="card-title" style={{ marginBottom: 3 }}>
            Why it matters
          </div>
          <div className="card-body" style={{ fontSize: 15 }}>
            Too-complex formatting (tables, images, columns, rare fonts) or
            missing keywords can make the parser scramble or skip you.
          </div>
        </div>
        <div className="card accent" style={{ padding: "12px 22px" }}>
          <div className="card-title" style={{ marginBottom: 3 }}>
            The takeaway
          </div>
          <div className="card-body" style={{ fontSize: 15 }}>
            Design for the parser first, decorate second. Mirror the language of
            the job description.
          </div>
        </div>
      </div>
    </Slide>
  );
}
