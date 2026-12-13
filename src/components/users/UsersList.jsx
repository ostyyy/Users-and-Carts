import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import { getUsers } from '../../store/slices/usersSlice';

import { List, ListItem, ListItemButton, ListItemText } from '@mui/material';

function UsersList() {
    const dispatch = useDispatch();
    const users = useSelector((state) => state.usersList.users);

    useEffect(() => {
        dispatch(getUsers());
    }, [dispatch]);

    return (
        <>
            <List>
                {users.map(({ id, firstName, lastName }) => (
                    <ListItem key={id} disablePadding>
                        <ListItemButton component={Link} to={`/users/${id}`}>
                            <ListItemText
                                primary={`${lastName} ${firstName}`}
                            />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
        </>
    );
}

export default UsersList;
