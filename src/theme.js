import { createTheme } from '@mui/material/styles';
import '@fontsource/cairo/400.css';
import '@fontsource/cairo/600.css';
import '@fontsource/cairo/700.css';
const lightPalette = {
  mode: 'light',
  primary: {
    main: '#3563C9',
    light: '#E9EDFC',
    dark: '#234BA5',
    contrastText: '#FFFFFF',
  },
  secondary: {
    main: '#C5D7F7',
    light: '#EEF0FC',
    contrastText: '#171D2B',
  },
  background: {
    default: '#F8F7FC',
    paper: '#FFFFFF',
  },
  text: {
    primary: '#171D2B',
    secondary: '#64748B',
  },
};

const darkPalette = {
  mode: 'dark',
  primary: {
    main: '#60A5FA',
    light: '#1E293B',
    dark: '#2563EB',
    contrastText: '#0F172A',
  },
  secondary: {
    main: '#334155',
    light: '#273449',
    contrastText: '#F8FAFC',
  },
  background: {
    default: '#0F172A',
    paper: '#1E293B',
  },
  text: {
    primary: '#F8FAFC',
    secondary: '#94A3B8',
  },
  divider: '#334155',
};
export const getTheme = (mode, language) => {
  return createTheme({

    palette: mode === 'light' ? lightPalette : darkPalette,

    typography: {
      fontFamily: language === 'ar'
        ? 'Cairo, sans-serif'
        : 'Roboto, Arial, sans-serif',

      button: {
        textTransform: 'none',
        fontWeight: 600,
      },
    },

    shape: {
      borderRadius: 8,
    },

    components: {
      MuiTextField: {
        defaultProps: {
          fullWidth: true,
          margin: 'normal',
        }
      }
    }

  });
};