import { createSlice } from "@reduxjs/toolkit";
 
const bookSlice = createSlice({
   
    name: "books",
 
    initialState: {
        java: 100,
        dsa: 50,
        react: 75
    },
 
    reducers: {
 
        addjava: (state) => {
            state.java = state.java + 1;
        },

        salejava: (state) => {
            state.java = state.java - 1;
        },

        addNjava: (state, action) => {
            state.java = state.java + Number(action.payload);
        },

        subNjava: (state, action) => {
            state.java = state.java - Number(action.payload);
        },


        adddsa: (state) => {
            state.dsa = state.dsa + 1;
        },

        saledsa: (state) => {
            state.dsa = state.dsa - 1;
        },

        addNdsa: (state, action) => {
            state.dsa = state.dsa + Number(action.payload);
        },

        subNdsa: (state, action) => {
            state.dsa = state.dsa - Number(action.payload);
        },


        addreact: (state) => {
            state.react = state.react + 1;
        },

        subreact: (state) => {
            state.react = state.react - 1;
        },

        addNreact: (state, action) => {
            state.react = state.react + Number(action.payload);
        },

        subNreact: (state, action) => {
            state.react = state.react - Number(action.payload);
        }

 
 
    }
 
});
 
export const { salejava, addjava, saledsa, adddsa, addNjava, subNjava, addNdsa, subNdsa, addreact, subreact, addNreact, subNreact } = bookSlice.actions;
export default bookSlice.reducer;
 