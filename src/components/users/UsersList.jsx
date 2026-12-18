import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import {
    Box,
    List,
    ListItem,
    ListItemButton,
    Typography,
    Button,
} from '@mui/material';

import { getUsers, deleteUser } from '../../store/slices/usersSlice';

function UsersList() {
    const dispatch = useDispatch();
    const users = useSelector((state) => state.usersList.users);

    // loading when list is empty
    useEffect(() => {
        if (!users.length) {
            dispatch(getUsers());
        }
    }, [dispatch, , users.length]);

    return (
        <Box sx={{ maxWidth: 1000, mx: 'auto', py: 4 }}>
            <List
                sx={{
                    p: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 1.5,
                }}
            >
                {users.map(({ id, firstName, lastName }) => (
                    <ListItem
                        key={id}
                        disablePadding
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: '1fr 100px 100px',
                            gap: 1.5,
                            maxWidth: 800,
                            width: '100%',
                        }}
                    >
                        <ListItemButton
                            component={Link}
                            to={`/users/${id}`}
                            sx={{
                                justifyContent: 'center',
                                bgcolor: 'primary.light',
                                borderRadius: '6px',
                                px: 2,
                                py: 1,
                                minWidth: 0,
                            }}
                        >
                            <Typography
                                variant="body1"
                                sx={{
                                    color: 'primary.main',
                                    textAlign: 'center',
                                }}
                            >
                                {firstName} {lastName}
                            </Typography>
                        </ListItemButton>

                        <Button
                            component={Link}
                            to={`/users/${id}/edit`}
                            variant="outlined"
                            color="primary"
                            sx={{ borderRadius: '6px', fontSize: '18px' }}
                        >
                            Edit
                        </Button>

                        <Button
                            variant="outlined"
                            color="error"
                            sx={{
                                borderRadius: '6px',
                                fontSize: '18px',
                            }}
                            onClick={() => dispatch(deleteUser(id))}
                        >
                            Delete
                        </Button>
                    </ListItem>
                ))}
            </List>
        </Box>
    );
}

export default UsersList;
