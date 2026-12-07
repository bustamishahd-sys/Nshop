import { RouterProvider } from 'react-router'
import router from './router'
import { ToastContainer } from 'react-toastify'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { ThemeProvider } from '@mui/material/styles'
import { useThemeStore } from './store/themestore'
import 'react-toastify/dist/ReactToastify.css'
import { getTheme } from './theme'
import CssBaseline from '@mui/material/CssBaseline'
export default function App() {
  const queryClient = new QueryClient()
  const mode = useThemeStore((state) => state.mode) 
  const theme = getTheme(mode)
  return (
    <>
    <ThemeProvider theme={theme}>
      <QueryClientProvider client={queryClient}>
    <RouterProvider router={router} />
    <ToastContainer />
    <CssBaseline />
    <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
    </ThemeProvider>
    </>
  )
}
