import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
function HomePage() {
    return (
        <Box sx={{ py: 5, maxWidth: 800, mx: 'auto', textAlign: 'center' }}>
            <Typography
                variant="h2"
                sx={{
                    color: 'primary.dark',
                }}
            >
                Carts and Users
            </Typography>
            <Typography variant="body1" sx={{ color: 'primary.main', mt: 6 }}>
                Browse users, inspect their shopping carts, and manage records
                with ease. Switch between sections using the navigation menu
                above to get started.
            </Typography>
        </Box>
    );
}

export default HomePage;
