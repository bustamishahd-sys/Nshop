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
    light: '#EEF2FF',
    contrastText: '#0F172A',
  },

  background: {
    default: '#F8FAFC',
    paper: '#FFFFFF',
  },

  text: {
    primary: '#0F172A',
    secondary: '#64748B',
  },

  divider: '#E2E8F0',

  action: {
    hover: 'rgba(53, 99, 201, 0.05)',
    selected: 'rgba(53, 99, 201, 0.10)',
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

  action: {
    hover: 'rgba(96, 165, 250, 0.08)',
    selected: 'rgba(96, 165, 250, 0.15)',
  },
};

export const getTheme = (mode, language) => {
  return createTheme({

    palette: mode === 'light' ? lightPalette : darkPalette,

    typography: {
      fontFamily: language === 'ar'
        ? 'Cairo, sans-serif'
        : 'Roboto, Arial, sans-serif',

      h1: { fontWeight: 700 },
      h2: { fontWeight: 700 },
      h3: { fontWeight: 700 },
      h4: { fontWeight: 700 },
      h5: { fontWeight: 700 },
      h6: { fontWeight: 600 },

      body1: {
        fontSize: '1rem',
        lineHeight: 1.6,
      },

      body2: {
        fontSize: '0.875rem',
        lineHeight: 1.6,
      },

      button: {
        textTransform: 'none',
        fontWeight: 600,
      },
    },

    shape: {
      borderRadius: 8,
    },

    components: {

      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },

        styleOverrides: {
          root: {
            borderRadius: 8,
          },
        },
      },

      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            borderRadius: 12,
          },
        },
      },

      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },

      MuiTextField: {
        defaultProps: {
          fullWidth: true,
          margin: 'normal',
        },
      },

      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 8,
          },
        },
      },

      MuiChip: {
        styleOverrides: {
          root: {
            fontWeight: 600,
          },
        },
      },

      MuiCssBaseline: {
        styleOverrides: {
          body: {
            margin: 0,
          },

          '*': {
            boxSizing: 'border-box',
          },
        },
      },

    },

  });
};