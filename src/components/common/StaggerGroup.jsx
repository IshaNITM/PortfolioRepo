export function StaggerGroup({ children, className = '', as: Tag = 'div' }) {
  return <Tag className={`stagger-group ${className}`.trim()}>{children}</Tag>
}
