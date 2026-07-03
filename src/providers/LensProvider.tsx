import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'
import type { LensId } from '../content/lenses'

interface LensCtx {
  lens: LensId
  setLens: (l: LensId) => void
}

const LensContext = createContext<LensCtx>({ lens: 'plain', setLens: () => {} })

export function LensProvider({ children }: { children: ReactNode }) {
  const [lens, setLens] = useState<LensId>('plain')
  return <LensContext.Provider value={{ lens, setLens }}>{children}</LensContext.Provider>
}

export function useLens() {
  return useContext(LensContext)
}
