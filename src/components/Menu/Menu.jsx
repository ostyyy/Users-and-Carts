import { NavLink } from 'react-router-dom';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

import {
    HomeRounded,
    ShoppingCartRounded,
    RecentActorsRounded,
} from '@mui/icons-material';

const buttonSx = {
    color: 'primary.main',
    bgcolor: 'secondary.light',
    borderRadius: '3px',
    fontWeight: 700,
    px: 2,
    py: 1,
    gap: 1,
    '&:hover': {
        bgcolor: '#ebd3ff',
    },
    '&.active': {
        bgcolor: '#ebd3ff',
        color: 'primary.dark',
    },
};

function Menu() {
    return (
        <Box
            component="nav"
            sx={{
                width: '100%',
                bgcolor: 'secondary.light',
                borderBottom: '1px solid #c6e7ff',
            }}
        >
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '10px',
                    gap: 5,
                }}
            >
                <Button component={NavLink} to="/" end sx={buttonSx}>
                    <HomeRounded />
                    <span>Home</span>
                </Button>
                <Button component={NavLink} to="/carts" sx={buttonSx}>
                    <ShoppingCartRounded />
                    <span>Carts</span>
                </Button>
                <Button component={NavLink} to="/users" sx={buttonSx}>
                    <RecentActorsRounded />
                    <span>Users</span>
                </Button>
            </Box>
        </Box>
    );
}

export default Menu;
