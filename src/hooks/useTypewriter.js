import { useEffect, useState } from 'react'

export function useTypewriter(words, { typingSpeed = 80, pause = 2000, deleteSpeed = 45 } = {}) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex % words.length]

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          const next = current.slice(0, text.length + 1)
          setText(next)

          if (next === current) {
            setTimeout(() => setIsDeleting(true), pause)
          }
        } else {
          const next = current.slice(0, text.length - 1)
          setText(next)

          if (next === '') {
            setIsDeleting(false)
            setWordIndex((index) => (index + 1) % words.length)
          }
        }
      },
      isDeleting ? deleteSpeed : typingSpeed
    )

    return () => clearTimeout(timeout)
  }, [text, isDeleting, wordIndex, words, typingSpeed, pause, deleteSpeed])

  return text
}
