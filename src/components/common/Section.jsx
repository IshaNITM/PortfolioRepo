export function Section({ id, ariaLabelledBy, children }) {
  return (
    <section id={id} aria-labelledby={ariaLabelledBy}>
      <div className="wrap">{children}</div>
    </section>
  )
}
