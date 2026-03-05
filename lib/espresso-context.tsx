"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

interface EspressoContextType {
  targetTime: number
  setTargetTime: (t: number) => void
}

const EspressoCtx = createContext<EspressoContextType>({
  targetTime: 28,
  setTargetTime: () => {},
})

export function EspressoProvider({ children }: { children: ReactNode }) {
  const [targetTime, setTargetTime] = useState(28)
  return (
    <EspressoCtx.Provider value={{ targetTime, setTargetTime }}>
      {children}
    </EspressoCtx.Provider>
  )
}

export function useEspressoTarget() {
  return useContext(EspressoCtx)
}
