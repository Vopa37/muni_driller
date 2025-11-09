import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { routeTree } from './routeTree.gen.ts'
import { RouterProvider, createRouter } from '@tanstack/react-router'
import { Provider as ChakraProvider } from '@/components/ui/provider.tsx'
import AuthProvider from './components/auth/AuthProvider.tsx'
import { CookiesProvider } from 'react-cookie'
import { Provider as ReduxProvider } from 'react-redux'
import store from './stores/store.ts'

const queryClient = new QueryClient()
const router = createRouter({ routeTree })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ChakraProvider>
        <CookiesProvider>
          <ReduxProvider store={store}>
            <AuthProvider>
              <RouterProvider router={router} />
            </AuthProvider>
          </ReduxProvider>
        </CookiesProvider>
      </ChakraProvider>
    </QueryClientProvider>
  </StrictMode>
)
