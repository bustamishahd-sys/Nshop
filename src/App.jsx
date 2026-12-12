import { RouterProvider } from 'react-router'
import router from './router'
import { ToastContainer } from 'react-toastify'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { ThemeProvider } from '@mui/material/styles'
import { useThemeStore } from './store/themeStore.js'
import 'react-toastify/dist/ReactToastify.css'
import { getTheme } from './theme'
import CssBaseline from '@mui/material/CssBaseline'
import { useLanguageStore } from './store/languageStore'
import i18n from './i18n.js'
import { useEffect } from 'react'
export default function App() {
  const queryClient = new QueryClient()
  const mode = useThemeStore((state) => state.mode) 
  const language = useLanguageStore((state) => state.language);
  const theme = getTheme(mode, language);
  useEffect(() => {
i18n.changeLanguage(language); 
document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
document.documentElement.lang = language;
  }, [language]);

  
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
