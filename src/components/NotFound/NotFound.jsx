import { Link } from 'react-router-dom';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

function NotFound() {
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 3,
                margin: '30px',
            }}
        >
            <Typography
                variant="h3"
                sx={{
                    color: 'error.main',
                    py: 4,
                }}
            >
                Oh-Oh! 404 Not Found
            </Typography>

            <Button
                component={Link}
                to="/"
                variant="contained"
                color="secondary"
                sx={{
                    px: 3,
                    py: 2,
                    borderRadius: '4px',
                }}
            >
                Back to Home
            </Button>
        </Box>
    );
}

export default NotFound;
