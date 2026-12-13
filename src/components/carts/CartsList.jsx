import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import { getCarts } from '../../store/slices/cartsSlice';

import { List, ListItem, ListItemButton, ListItemText } from '@mui/material';

function CartsList() {
    const dispatch = useDispatch();
    const carts = useSelector((state) => state.cartsList.carts);

    useEffect(() => {
        dispatch(getCarts());
    }, [dispatch]);

    return (
        <>
            <List>
                {carts.map(({ id, total }) => {
                    return (
                        <ListItem key={id}>
                            <Link to={`/users/${id}`}>
                                Cart #{id} Total - {total} $
                            </Link>
                        </ListItem>
                    );
                })}
            </List>
        </>
    );
}

export default CartsList;
