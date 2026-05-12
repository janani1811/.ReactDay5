import { createSlice } from "@reduxjs/toolkit";

const initialState =
    JSON.parse(localStorage.getItem("books")) || {
        Java: 100,
        DSA: 80
    };

const bookSlice = createSlice({

    name: "books",

    initialState,

    reducers: {

        addBook: (state, action) => {
            state[action.payload] = 50;
            localStorage.setItem("books", JSON.stringify(state));
        },

        removeBook: (state, action) => {
            delete state[action.payload];
            localStorage.setItem("books", JSON.stringify(state));
        },

        buyBook: (state, action) => {
            if (state[action.payload] > 0) {
                state[action.payload] -= 1;
            }
            localStorage.setItem("books", JSON.stringify(state));
        },

        returnBook: (state, action) => {
            if (state[action.payload] !== undefined) {
                state[action.payload] += 1;
            }
            localStorage.setItem("books", JSON.stringify(state));
        }

    }

});

export const {
    addBook,
    removeBook,
    buyBook,
    returnBook
} = bookSlice.actions;

export default bookSlice.reducer;