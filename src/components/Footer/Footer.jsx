import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

function Footer() {
    return (
        <Box
            component="footer"
            sx={{
                width: '100%',
                bgcolor: 'primary.light',
                borderTop: '2px solid',
                borderColor: 'secondary.main',
            }}
        >
            <Box
                sx={{
                    maxWidth: 1000,
                    margin: 'auto',
                    display: 'flex',
                    justifyContent: 'center',
                    textAlign: 'center',
                    padding: '25px',
                }}
            >
                <Typography
                    variant="body2"
                    sx={{
                        color: 'primary.main',
                    }}
                >
                    Country: Ukraine | City: Zaporizhzhia | Street: Sobornyi
                    ave., 150
                </Typography>
            </Box>
        </Box>
    );
}

export default Footer;
