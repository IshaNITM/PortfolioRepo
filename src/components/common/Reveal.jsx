import { useScrollReveal } from '../../hooks/useScrollReveal'

export function Reveal({ children, className = '', as: Tag = 'div', delay = 0 }) {
  const ref = useScrollReveal()

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}
