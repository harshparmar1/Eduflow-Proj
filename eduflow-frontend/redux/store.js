'use client';
import { configureStore } from "@reduxjs/toolkit";
import { apiSlice } from "./features/api/apiSlice";
import authSlice from "./features/auth/authSlice";

export const store = configureStore({
    reducer: {
        [apiSlice.reducerPath]: apiSlice.reducer,
        auth: authSlice
    },
    devTools: process.env.NODE_ENV !== 'production',
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(apiSlice.middleware)
});

// Call the loadUser function on every page load
const initializeApp = async () => {
    try {
        await store.dispatch(apiSlice.endpoints.loadUser.initiate({}, { forceRefetch: true }));
    } catch (error) {
        console.error("Error initializing app:", error);
    }
};

initializeApp();