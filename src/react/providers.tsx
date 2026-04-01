import { StrictMode } from 'react'
import { I18nextProvider } from 'react-i18next'
import { Provider } from 'react-redux'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { TooltipProvider } from '@/components/ui/tooltip'
import { DirectionProvider } from '@/components/ui/direction'
import { Toaster } from '@/components/ui/sonner'
import { store } from './store'
import i18n from '@/i18n/config'
import { useLangDirection } from '@/hooks/use-lang-direction'

const queryClient = new QueryClient()

function ProvidersContent({ children }: { children: React.ReactNode }) {
  const direction = useLangDirection()

  return (
    <DirectionProvider dir={direction}>
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            {children}
            <Toaster />
          </TooltipProvider>
        </QueryClientProvider>
      </Provider>
    </DirectionProvider>
  )
}

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <StrictMode>
      <I18nextProvider i18n={i18n}>
        <ProvidersContent>{children}</ProvidersContent>
      </I18nextProvider>
    </StrictMode>
  )
}
