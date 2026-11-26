import React, { useEffect, useRef } from 'react'

export default function TubesCursor({
  className = '',
  children,
  tubeColors = ['#059669', '#5e72e4', '#8965e0'],
  lightColors = ['#10b981', '#21d4fd', '#b721ff', '#f4d03f'],
  lightIntensity = 200,
}) {
  const canvasRef = useRef(null)
  const appRef = useRef(null)

  const randomColors = (count) => {
    return new Array(count)
      .fill(0)
      .map(() => '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'))
  }

  useEffect(() => {
    const initTimer = setTimeout(() => {
      import(/* @vite-ignore */ 'https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js')
        .then((module) => {
          const Tubes = module.default
          if (canvasRef.current) {
            const app = Tubes(canvasRef.current, {
              tubes: {
                colors: tubeColors,
                lights: {
                  intensity: lightIntensity,
                  colors: lightColors,
                },
              },
            })
            appRef.current = app
          }
        })
        .catch((err) => console.error('Failed to load TubesCursor module:', err))
    }, 100)

    return () => {
      clearTimeout(initTimer)
      if (appRef.current && typeof appRef.current.dispose === 'function') {
        appRef.current.dispose()
      }
    }
  }, [])

  const handleClick = (e) => {
    // Avoid triggering color changes when clicking interactive elements
    if (e.target.closest('a') || e.target.closest('button') || e.target.closest('input')) {
      return
    }

    if (appRef.current) {
      const newTubeColors = randomColors(3)
      const newLightColors = randomColors(4)
      appRef.current.tubes.setColors(newTubeColors)
      appRef.current.tubes.setLightsColors(newLightColors)
    }
  }

  return (
    <div onClick={handleClick} className={`relative overflow-hidden ${className}`}>
      {/* 3D Tubes Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-auto z-0"
      />
      {children}
    </div>
  )
}
