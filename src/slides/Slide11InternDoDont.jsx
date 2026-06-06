import { Slide } from "./Slide.jsx";

export function Slide11InternDoDont({ active, footer }) {
  return (
    <Slide active={active} footer={footer}>
      <p className="eyebrow">ON THE JOB</p>
      <h2>During the Internship</h2>
      <div className="two-col">
        <div className="col-stack">
          <span className="pill">DO</span>
          <ul className="clean do">
            <li>Show initiative — don't wait to be told what to do.</li>
            <li>Try first, then ask thoughtful, specific questions.</li>
            <li>Over-communicate progress and always meet deadlines.</li>
            <li>Ask for feedback early — and act on it.</li>
            <li>Build relationships beyond your own team.</li>
            <li>Document everything you build for your resume.</li>
          </ul>
        </div>
        <div className="col-stack">
          <span className="pill">DON'T</span>
          <ul className="clean dont">
            <li>Don't sit idle waiting for instructions.</li>
            <li>Don't be afraid to ask for help.</li>
            <li>Don't treat it as just resume filler.</li>
            <li>Don't miss deadlines or overpromise.</li>
            <li>Don't ignore office culture and etiquette.</li>
            <li>Don't leave tasks unfinished or ship careless work.</li>
          </ul>
        </div>
      </div>
    </Slide>
  );
}
