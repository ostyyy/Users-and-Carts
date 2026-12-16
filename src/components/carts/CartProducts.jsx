import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { List, ListItem, Card, CardContent, Typography } from '@mui/material';

import { getCartById, getCartByUser } from '../../store/slices/cartsSlice';

function CartProducts() {
    const { userId, cartId } = useParams();
    const dispatch = useDispatch();
    const { selectedCart } = useSelector((state) => state.cartsList);

    useEffect(() => {
        if (userId) {
            dispatch(getCartByUser(userId));
        } else if (cartId) {
            dispatch(getCartById(cartId));
        }
    }, [dispatch, userId, cartId]);

    const products = selectedCart?.products ?? [];
    return (
        <List
            sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                maxWidth: 600,
                mx: 'auto',
                py: 4,
                px: 0,
            }}
        >
            {products.map(({ id, title, quantity, price }) => (
                <ListItem key={id}>
                    <Card
                        variant="outlined"
                        sx={{
                            width: '100%',
                            bgcolor: 'primary.light',
                            borderColor: 'secondary.main',
                            borderRadius: '20px',
                        }}
                    >
                        <CardContent
                            sx={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: 1,
                            }}
                        >
                            <Typography
                                variant="h5"
                                sx={{
                                    textAlign: 'center',
                                    py: 1,
                                    color: 'secondary.contrastText',
                                }}
                            >
                                {title}
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{
                                    color: 'secondary.dark',
                                    fontSize: '20px',
                                    px: 3,
                                }}
                            >
                                Quantity: {quantity}
                            </Typography>
                            <Typography
                                variant="body2"
                                sx={{
                                    color: 'secondary.dark',
                                    fontSize: '20px',
                                    px: 3,
                                }}
                            >
                                Price: {price} $
                            </Typography>
                        </CardContent>
                    </Card>
                </ListItem>
            ))}
        </List>
    );
}

export default CartProducts;
