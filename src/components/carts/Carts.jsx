import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { List, ListItem, Card, CardContent, Typography } from '@mui/material';

import { getCartById, getCartByUser } from '../../store/slices/cartsSlice';

function Carts() {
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
                maxWidth: 500,
            }}
        >
            {products.map(({ id: productId, title, quantity, price }) => (
                <ListItem key={productId}>
                    <Card variant="outlined" sx={{ width: '100%' }}>
                        <CardContent>
                            <Typography variant="h6" component="div">
                                {title}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Quantity: {quantity}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Price: {price} $
                            </Typography>
                        </CardContent>
                    </Card>
                </ListItem>
            ))}
        </List>
    );
}

export default Carts;
