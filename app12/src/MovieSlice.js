import { createSlice } from "@reduxjs/toolkit";

const initialState =
    JSON.parse(localStorage.getItem("movies")) || {
        Pushpa: 50,
        Jawan: 40
    };

const movieSlice = createSlice({

    name: "movies",

    initialState,

    reducers: {

        addMovie: (state, action) => {
            state[action.payload] = 50;
            localStorage.setItem("movies", JSON.stringify(state));
        },

        removeMovie: (state, action) => {
            delete state[action.payload];
            localStorage.setItem("movies", JSON.stringify(state));
        },

        bookMovie: (state, action) => {
            if (state[action.payload] > 0) {
                state[action.payload] -= 1;
            }
            localStorage.setItem("movies", JSON.stringify(state));
        },

        cancelMovie: (state, action) => {
            if (state[action.payload] !== undefined) {
                state[action.payload] += 1;
            }
            localStorage.setItem("movies", JSON.stringify(state));
        }

    }

});

export const {
    addMovie,
    removeMovie,
    bookMovie,
    cancelMovie
} = movieSlice.actions;

export default movieSlice.reducer;