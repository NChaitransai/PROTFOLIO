import { useEffect, useRef } from 'react'

function MatrixBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas dimensions
    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    // Character set (AI/ML themed: binary, hexadecimal, numbers, and some special symbols)
    const katakana = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ01<>[]{}+-*=@#$%&?'
    const alphabet = katakana.split('')

    const fontSize = 14
    let columns = Math.floor(canvas.width / fontSize)

    // Array to track the y-coordinate of each column
    let rainDrops = []
    for (let x = 0; x < columns; x++) {
      rainDrops[x] = Math.random() * -100 // randomize start positions so they don't fall all at once
    }

    const draw = () => {
      // Re-evaluate columns on resize
      const expectedColumns = Math.floor(canvas.width / fontSize)
      if (expectedColumns !== columns) {
        columns = expectedColumns
        rainDrops = []
        for (let x = 0; x < columns; x++) {
          rainDrops[x] = Math.random() * -100
        }
      }

      // Slightly transparent black background to create fading effect
      ctx.fillStyle = 'rgba(3, 3, 3, 0.08)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Green text style
      ctx.font = `300 ${fontSize}px monospace`

      // Render rain drops
      for (let i = 0; i < rainDrops.length; i++) {
        // Random character
        const text = alphabet[Math.floor(Math.random() * alphabet.length)]

        // Randomize shades of green/cyan for dynamic lighting depth
        const alpha = Math.random() * 0.4 + 0.3 // fade variation
        const isBright = Math.random() > 0.98  // rare bright white highlight

        if (isBright) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.9)'
        } else {
          // Beautiful dark green/emerald HSL colors
          ctx.fillStyle = `rgba(0, 255, 136, ${alpha})`
        }

        // Draw character
        const x = i * fontSize
        const y = rainDrops[i] * fontSize

        ctx.fillText(text, x, y)

        // Reset drop position if it goes past the screen
        if (y > canvas.height && Math.random() > 0.975) {
          rainDrops[i] = 0
        }

        // Move drop down
        rainDrops[i]++
      }
    }

    // Run at ~30 FPS to be extremely gentle on CPU/GPU
    const interval = setInterval(draw, 33)

    return () => {
      clearInterval(interval)
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full -z-10 pointer-events-none"
      style={{ background: '#030303' }}
    />
  )
}

export default MatrixBackground