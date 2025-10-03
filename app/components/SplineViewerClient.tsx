"use client"

import { useEffect, useRef, useState } from 'react'
import Script from 'next/script'

interface Props {
  sceneUrl: string
  fallback: string
}

export default function SplineViewerClient({ sceneUrl, fallback }: Props) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.disconnect()
          }
        })
      },
      { rootMargin: '200px' }
    )

    observer.observe(el)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (visible) {
      const t = setTimeout(() => setMounted(true), 50)
      return () => clearTimeout(t)
    }
  }, [visible])

  return (
    <div
      ref={ref}
      className="relative w-full aspect-[1/1] lg:w-[500px] lg:h-[500px] rounded-2xl shadow-xl ring-1 ring-gray-900/10 overflow-hidden"
    >
      <img
        src={fallback}
        alt="Flowers & Saints design concept (placeholder)"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-out ${
          mounted ? 'opacity-0 blur-[2px]' : 'opacity-100 blur-sm'
        }`}
        loading="lazy"
      />

      {mounted && (
        <>
          <Script src="https://unpkg.com/@splinetool/viewer@1.10.74/build/spline-viewer.js" strategy="lazyOnload" />
          <spline-viewer url={sceneUrl} style={{ width: '100%', height: '100%' }}></spline-viewer>
        </>
      )}
    </div>
  )
}
