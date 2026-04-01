import { type ReactNode } from 'react'
import { DirectionProvider } from '@/components/ui/direction'
import { useLangDirection } from '@/hooks/use-lang-direction'

export function DirectionProviderWrapper({ children }: { children: ReactNode }) {
  const direction = useLangDirection()
  return <DirectionProvider dir={direction}>{children}</DirectionProvider>
}
