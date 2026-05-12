import { configureStore } from "@reduxjs/toolkit";

import bookSlice from "./Bookslice";   // import reducer
 
export const Store = configureStore({
 
    reducer: {

        books: bookSlice,

    }
 
});
 