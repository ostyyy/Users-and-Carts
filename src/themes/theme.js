import { createTheme } from '@mui/material';

export const theme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            light: '#e8f4fd',
            main: '#1d56cf',
            dark: '#0024c2',
            contrastText: '#002d5e',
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

    components: {
        MuiOutlinedInput: {
            styleOverrides: {
                root: {
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#d7e5ff',
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#70a1c9',
                        borderWidth: '2px',
                    },
                    '& .MuiInputBase-input': { fontSize: '20px' },
                    backgroundColor: '#e7f3ffe1',
                },
                notchedOutline: { borderColor: '#61b8f1', borderWidth: '2px' },
                input: { color: '#094ea8' },
            },
        },
    },
});
