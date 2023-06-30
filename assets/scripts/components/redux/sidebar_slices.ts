import { createSlice } from "@reduxjs/toolkit";

let initialState = {
                    //Note Initial value is collapsed because all classes are "collapsed" at the start
                    Class_Name: "collapsed"
                    }

export let Class_Name_Slice = createSlice({
        name: "Change_All_Sidebar_Classes",
        initialState,
        reducers:
        {
            Expand: (state) => 
            {
                state.Class_Name = "expanded"
            },
            Collapse: (state) => 
            {
                state.Class_Name = "collapsed"
            }
            
        }
})

export let {Expand, Collapse} = Class_Name_Slice.actions;
export let Class_Name_Reducer = Class_Name_Slice.reducer;