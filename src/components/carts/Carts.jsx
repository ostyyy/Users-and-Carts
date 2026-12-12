import React from 'react';
import { List, ListItem, Card, CardContent, Typography } from '@mui/material';

function Carts() {
    return (
        <List
            sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                maxWidth: 500,
            }}
        >
            <ListItem>
                <Card variant="outlined" sx={{ width: '100%' }}>
                    <CardContent>
                        <Typography variant="h6" component="div">
                            Title:
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Quantity:
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Price:
                        </Typography>
                    </CardContent>
                </Card>
            </ListItem>
        </List>
    );
}

export default Carts;
