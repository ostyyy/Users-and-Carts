import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import api from '../../api';
import { setError, setStatus } from '../../services/reducer-service';

const CARTS_SLICE_NAME = 'carts';

const initialState = {
    carts: [],
    selectedCart: null,
    status: null,
    error: null,
};

export const getCarts = createAsyncThunk(
    `${CARTS_SLICE_NAME}/getCarts`,
    async function (_, { rejectWithValue }) {
        try {
            const { status, data } = await api.get(`/${CARTS_SLICE_NAME}`);
            if (status >= 400) {
                throw new Error(`Oh-oh! Error status is ${status}`);
            }
            return data.carts;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    },
);

export const getUserCarts = createAsyncThunk(
    `${CARTS_SLICE_NAME}/getUserCarts`,
    async function (userId, { rejectWithValue }) {
        try {
            const { status, data } = await api.get(
                `/${CARTS_SLICE_NAME}/user/${userId}`,
            );
            if (status >= 400) {
                throw new Error(`Oh-oh! Error status is ${status}`);
            }
            return data.carts;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    },
);

export const getCartById = createAsyncThunk(
    `${CARTS_SLICE_NAME}/getCartById`,
    async function (cartId, { rejectWithValue }) {
        try {
            const { status, data } = await api.get(
                `/${CARTS_SLICE_NAME}/${cartId}`,
            );
            if (status >= 400) {
                throw new Error(`Oh-oh! Error status is ${status}`);
            }
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    },
);

const cartsSlice = createSlice({
    name: CARTS_SLICE_NAME,
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        // ---> getCarts
        builder.addCase(getCarts.fulfilled, (state, { payload }) => {
            state.carts = payload;
            state.status = 'fulfilled';
            state.error = null;
        });
        builder.addCase(getCarts.rejected, setError);
        builder.addCase(getCarts.pending, setStatus);

        // ---> getUserCarts
        builder.addCase(getUserCarts.fulfilled, (state, { payload }) => {
            state.carts = payload;
            state.status = 'fulfilled';
            state.error = null;
        });
        builder.addCase(getUserCarts.rejected, setError);
        builder.addCase(getUserCarts.pending, setStatus);

        // ---> getCartById
        builder.addCase(getCartById.fulfilled, (state, { payload }) => {
            state.selectedCart = payload;
            state.status = 'fulfilled';
            state.error = null;
        });
        builder.addCase(getCartById.rejected, setError);
        builder.addCase(getCartById.pending, setStatus);
    },
});
export default cartsSlice.reducer;
