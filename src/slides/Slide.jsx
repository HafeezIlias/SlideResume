export function Slide({ dark = false, center = false, active = false, footer, children }) {
  const cls = [
    "slide",
    dark ? "dark" : "",
    center ? "center" : "",
    active ? "slide-enter" : "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <section className={cls}>
      {children}
      {footer && <div className="slide-footer">{footer}</div>}
    </section>
  );
}
