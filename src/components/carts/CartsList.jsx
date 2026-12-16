import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import { getCarts } from '../../store/slices/cartsSlice';

import { Box, List, ListItem, ListItemButton, Typography } from '@mui/material';

function CartsList() {
    const dispatch = useDispatch();
    const carts = useSelector((state) => state.cartsList.carts);

    useEffect(() => {
        dispatch(getCarts());
    }, [dispatch]);

    return (
        <Box sx={{ maxWidth: 800, mx: 'auto', py: 4 }}>
            <List
                sx={{
                    p: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 1,
                }}
            >
                {carts.map(({ id, total }) => {
                    return (
                        <ListItem key={id} sx={{ justifyContent: 'center' }}>
                            <ListItemButton
                                component={Link}
                                to={`/carts/${id}`}
                                sx={{
                                    justifyContent: 'center',
                                    bgcolor: 'primary.light',
                                }}
                            >
                                <Typography
                                    variant="body1"
                                    sx={{
                                        color: 'primary.main',
                                        textAlign: 'center',
                                    }}
                                >
                                    Cart #{id} Total - {total} $
                                </Typography>
                            </ListItemButton>
                        </ListItem>
                    );
                })}
            </List>
        </Box>
    );
}

export default CartsList;
