import { configureStore } from '@reduxjs/toolkit';
import { logger } from 'redux-logger';

import cartsReducer from './slices/cartsSlice';
import usersReducer from './slices/usersSlice';

export default configureStore({
    reducer: {
        cartsList: cartsReducer,
        usersList: usersReducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger),
});
