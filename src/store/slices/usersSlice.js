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

const mergeUserData = (user, payload) => ({
    ...user,
    ...payload,
    address: { ...user.address, ...payload.address },
});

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

export const deleteUser = createAsyncThunk(
    `${USERS_SLICE_NAME}/deleteUser`,
    async function (userId, { rejectWithValue }) {
        try {
            const { status, data } = await api.delete(
                `/${USERS_SLICE_NAME}/${userId}`,
            );
            if (status >= 400) {
                throw new Error(`Oh-oh! Error status is ${status}`);
            }
            return userId;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    },
);

export const updateUser = createAsyncThunk(
    `${USERS_SLICE_NAME}/updateUser`,
    async function (user, { rejectWithValue }) {
        try {
            const { status, data } = await api.put(
                `/${USERS_SLICE_NAME}/${user.id}`,
                user,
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
        // deleteUser: (state, { payload }) => {
        //     state.users = state.users.filter((user) => user.id !== payload);
        // },
        // updateUser: (state, { payload }) => {
        //     state.users = state.users.map((user) =>
        //         user.id === payload.id ? payload : user,
        //     );
        // },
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

        // --> updateUser
        builder.addCase(updateUser.fulfilled, (state, { payload }) => {
            state.users = state.users.map((user) =>
                user.id === payload.id ? mergeUserData(user, payload) : user,
            );
            if (state.selectedUser?.id === payload.id) {
                state.selectedUser = mergeUserData(state.selectedUser, payload);
            }
            state.status = 'fulfilled';
            state.error = null;
        });

        builder.addCase(updateUser.rejected, setError);
        builder.addCase(updateUser.pending, setStatus);

        // --> deleteUser
        builder.addCase(deleteUser.fulfilled, (state, { payload }) => {
            state.users = state.users.filter((user) => user.id !== payload);
            state.status = 'fulfilled';
            state.error = null;
        });
        builder.addCase(deleteUser.rejected, setError);
        builder.addCase(deleteUser.pending, setStatus);
    },
});
export default usersSlice.reducer;
