export function Eyebrow({ children, showDot = false }) {
  return (
    <span className="eyebrow">
      {showDot && <span className="dot" aria-hidden="true" />}
      {children}
    </span>
  )
}
