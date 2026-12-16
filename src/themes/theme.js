import { createTheme } from '@mui/material';

export const theme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            light: '#e8f4fd',
            main: '#1d56cf',
            dark: '#0024c2',
            contrastText: '#132a42',
        },
        secondary: {
            light: '#eef7fc',
            main: '#9bd3f5',
            dark: '#0585cf',
            contrastText: '#0156b8',
        },
        error: {
            main: '#e96787',
            light: '#ff8fab',
            contrastText: '#fff',
        },
        success: {
            main: '#a8e6c2',
            dark: '#67c193',
            contrastText: '#1d5c42',
        },
    },

    typography: {
        body1: {
            fontSize: '27px',
        },
        body2: {
            fontSize: '18px',
            fontWeight: 600,
        },
        button: {
            fontSize: '18px',
            textTransform: 'uppercase',
            fontWeight: 700,
        },
        h1: {
            fontSize: '60px',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            fontWeight: 700,
        },
        h2: {
            fontSize: '30px',
            letterSpacing: '1px',
            fontWeight: 700,
            textTransform: 'uppercase',
        },
        h5: {
            fontSize: '22px',
            letterSpacing: '1px',
            fontWeight: 600,
            textTransform: 'uppercase',
        },
    },

    custom: {
        newBtn: {
            bg: '#f2d9ff',
            text: '#8a4fcf',
            border: '#d8a7f0',
        },
    },
});
