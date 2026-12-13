import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import api from '../../api';
import { setError, setStatus } from '../../services/reducer-service';

const USERS_SLICE_NAME = 'users';

const initialState = {
    users: [],
    selectedUser: null,
    status: null,
    error: null,
};

export const getUsers = createAsyncThunk(
    `${USERS_SLICE_NAME}/getUsers`,
    async function (_, { rejectWithValue }) {
        try {
            const { status, data } = await api.get(`/${USERS_SLICE_NAME}`);
            if (status >= 400) {
                throw new Error(`Oh-oh! Error status is ${status}`);
            }
            return data.users;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    },
);

export const getUserById = createAsyncThunk(
    `${USERS_SLICE_NAME}/getUserById`,
    async function (userId, { rejectWithValue }) {
        try {
            const { status, data } = await api.get(
                `/${USERS_SLICE_NAME}/${userId}`,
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

const usersSlice = createSlice({
    name: USERS_SLICE_NAME,
    initialState,
    reducers: {
        deleteUser: (state, { payload }) => {
            state.users = state.users.filter((user) => user.id !== payload);
        },
        updateUser: (state, { payload }) => {
            state.users = state.users.map((user) =>
                user.id === payload.id ? payload : user,
            );
        },
    },

    extraReducers: (builder) => {
        // ---> getUsers
        builder.addCase(getUsers.fulfilled, (state, { payload }) => {
            state.users = payload;
            state.status = 'fulfilled';
            state.error = null;
        });
        builder.addCase(getUsers.rejected, setError);
        builder.addCase(getUsers.pending, setStatus);

        // ---> getUserById
        builder.addCase(getUserById.fulfilled, (state, { payload }) => {
            state.selectedUser = payload;
            state.status = 'fulfilled';
            state.error = null;
        });
        builder.addCase(getUserById.rejected, setError);
        builder.addCase(getUserById.pending, setStatus);
    },
});
export const { deleteUser, updateUser } = usersSlice.actions;
export default usersSlice.reducer;
