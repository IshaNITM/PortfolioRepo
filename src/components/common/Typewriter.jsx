import { useTypewriter } from '../../hooks/useTypewriter'

export function Typewriter({ words, className = '' }) {
  const text = useTypewriter(words)

  return (
    <span className={`typewriter ${className}`.trim()} aria-live="polite">
      <span className="typewriter__text">{text}</span>
      <span className="typewriter__cursor" aria-hidden="true" />
    </span>
  )
}
