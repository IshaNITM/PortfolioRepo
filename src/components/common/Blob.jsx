export function Blob({ className = '' }) {
  return <div className={`blob ${className}`.trim()} aria-hidden="true" />
}
