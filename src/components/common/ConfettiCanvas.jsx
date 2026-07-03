export function ConfettiCanvas({ canvasRef }) {
  return (
    <canvas
      ref={canvasRef}
      id="confetti"
      className="confetti-canvas"
      aria-hidden="true"
    />
  )
}
