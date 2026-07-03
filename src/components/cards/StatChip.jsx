import { useCountUp } from '../../hooks/useCountUp'

export function StatChip({ value, label }) {
  const { ref, display } = useCountUp(value)

  return (
    <div className="chip stat-chip" ref={ref}>
      <b>{display}</b>
      {label}
    </div>
  )
}
