import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { List, ListItem, ListItemButton, ListItemText } from '@mui/material';

function CartsList() {
    return (
        <>
            <List>
                <ListItem>
                   {/* <Link to={`/carts/${cart.id}`}>
                        Cart #{cart.id} Total - {cart.total} $
                    </Link> */}
                </ListItem>
            </List>
        </>
    );
}

export default CartsList;
