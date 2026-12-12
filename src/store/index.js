import { configureStore } from '@reduxjs/toolkit';
import { logger } from 'redux-logger';

import cartsReducer from './slices/cartsSlice';

export default configureStore({
    reducer: {
        cartsList: cartsReducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger),
});
