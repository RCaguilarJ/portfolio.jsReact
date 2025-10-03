"use client"

import React, { useRef, useState } from 'react'

type AnyProps = React.HTMLAttributes<HTMLElement> & { [key: string]: any }

function createElement(tag: string) {
  const Comp = React.forwardRef<HTMLElement, AnyProps>(({ children, className, ...rest }, ref) => {
    // strip animation-specific props if present
    const { initial, animate, transition, whileHover, whileTap, exit, variants, ...clean } = rest as any
    return React.createElement(tag, { ref, className, ...clean }, children)
  })
  Comp.displayName = `motion.${tag}`
  return Comp
}

const tags = [
  'div','h1','h2','h3','p','span','header','section','footer','img','a','button','ul','li','nav','main','article'
]

export const motion: any = {}
for (const t of tags) motion[t] = createElement(t)

// No-op hooks and helpers to avoid runtime errors when framer-motion isn't used
export function useAnimation() {
  return {
    start: async () => {},
    stop: () => {},
  }
}

export function useMotionValue(initial: any) {
  const ref = useRef({ current: initial })
  return ref.current
}

export function useScroll() {
  return { scrollY: 0 }
}

export function useTransform() {
  return (v: any) => v
}

export function useSpring(v: any) {
  return v
}

export function useInView() {
  return false
}

export const AnimatePresence = ({ children }: AnyProps) => React.createElement(React.Fragment, null, children)

export default motion
