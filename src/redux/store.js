import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice"
import memberReducer from "./memberDataSlice"

const store = configureStore({
    reducer: {
        auth: authReducer,
        member: memberReducer
    }
});

export default store;