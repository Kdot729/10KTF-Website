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
                console.log("1")
                state.Class_Name = "Expaned"
            },
            Collapse: (state) => 
            {
                console.log("2")
                state.Class_Name = "Collapse"
            }
            
        }
})

export let {Expand, Collapse} = Class_Name_Slice.actions;
export let Class_Name_Reducer = Class_Name_Slice.reducer;