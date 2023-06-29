import { createSlice } from "@reduxjs/toolkit";

let initialState = {
                    Class_Name: "Collapse"
                    }

export let Class_Name_Slice = createSlice({
        name: "Change",
        initialState,
        reducers:
        {
            Expand: (state) => 
            {
                state.Class_Name = "Expaned"
            },
            Collapse: (state) => 
            {
                state.Class_Name = "Collapse"
            }
            
        }
})

export let {Expand, Collapse} = Class_Name_Slice.actions;
export default Class_Name_Slice.reducer;