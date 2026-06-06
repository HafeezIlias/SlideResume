import { Slide } from "./Slide.jsx";

export function Slide06BestAvoid({ active, footer }) {
  return (
    <Slide active={active} footer={footer}>
      <p className="eyebrow">RESUME BEST PRACTICES</p>
      <h2>
        Avoid <span className="accent-text">this</span>
      </h2>
      <ul className="clean dont">
        <li>
          <strong>No self-scoring</strong> — skip skill bars or star ratings.
        </li>
        <li>
          <strong>No graphics</strong> — no clip art, icons, or photos.
        </li>
        <li>
          <strong>No complex layouts</strong> — no tables, text boxes, or
          columns.
        </li>
        <li>
          <strong>No hidden contact info</strong> — parsers ignore
          headers/footers.
        </li>
        <li>
          <strong>No typos</strong> — check grammar and read it aloud.
        </li>
      </ul>
    </Slide>
  );
}
