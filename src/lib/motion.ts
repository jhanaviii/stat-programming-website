export const ease = [0.16, 1, 0.3, 1] as const

export const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease } },
}

export const staggerChildren = (staggerMs = 0.1) => ({
  hidden: {},
  visible: { transition: { staggerChildren: staggerMs } },
})

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease } },
}

export const slideRight = {
  hidden: { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease } },
}

export const cardHover = {
  rest: { y: 0, borderColor: 'rgba(255,255,255,0.06)' },
  hover: { y: -3, borderColor: 'rgba(34,211,200,0.4)', transition: { duration: 0.2 } },
}

export const reducedFadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.15 } },
}
