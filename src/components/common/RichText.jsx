export function RichText({ parts }) {
  return (
    <>
      {parts.map((part, index) => {
        if (typeof part === 'string') {
          return <span key={index}>{part}</span>
        }
        return <strong key={index}>{part.bold}</strong>
      })}
    </>
  )
}
