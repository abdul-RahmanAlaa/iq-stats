import { createRoot } from 'react-dom/client'
import { Providers } from './providers'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <Providers>
    <App />
  </Providers>,
)
