import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

function Header() {
    return (
        <Box
            component="header"
            sx={{
                width: '100%',
                bgcolor: 'primary.light',
                borderBottom: '2px solid',
                borderColor: 'secondary.main',
            }}
        >
            <Box
                sx={{
                    maxWidth: 1000,
                    margin: 'auto',
                    padding: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}
            >
                <Typography
                    variant="h1"
                    sx={{
                        fontSize: '34px',
                        letterSpacing: '0.5px',
                        fontWeight: 600,
                        color: 'primary.main',
                    }}
                >
                    Carts Products Manager
                </Typography>

                <Button
                    variant="outlined"
                    size="small"
                    sx={{
                        bgcolor: 'background.paper',
                        color: 'primary.main',
                        borderColor: 'secondary.main',
                    }}
                >
                    LOGIN
                </Button>
            </Box>
        </Box>
    );
}

export default Header;
