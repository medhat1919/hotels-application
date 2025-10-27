 import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
  import { ClerkProvider } from '@clerk/clerk-react'


// Allow multiple env var names so deployments (Vercel/GitHub) can use either the VITE_ prefix
// or a NEXT_PUBLIC_* variable name. Vite exposes vars starting with VITE_ to the client.
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY || import.meta.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
if (!PUBLISHABLE_KEY) {
  throw new Error('Missing Publishable Key. Set VITE_CLERK_PUBLISHABLE_KEY (preferred) or NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY in your environment before building.')
}

createRoot(document.getElementById('root')).render(
           <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
     <BrowserRouter>

    <App />
        </BrowserRouter>

          </ClerkProvider>

  )
