import { configureStore } from "@reduxjs/toolkit";
import usersReducer from "./features/usersSlice";
import layoutReducer from "./features/layoutSlice";

export const store = configureStore({
    reducer: {
        users: usersReducer,
        layout: layoutReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
