import { createSlice } from "@reduxjs/toolkit";

let initialState = {
                    //Note Initial value is collapsed because all classes are "collapsed" at the start
                    Width_Class_Name: "collapsed"
                    }

export let Width_Class_Name_Slice = createSlice({
        name: "Change_All_Sidebar_Classes",
        initialState,
        reducers:
        {
            Expand: (state) => 
            {
                state.Width_Class_Name = "expanded"
            },
            Collapse: (state) => 
            {
                state.Width_Class_Name = "collapsed"
            }
            
        }
})

export let {Expand, Collapse} = Width_Class_Name_Slice.actions;
export let Width_Class_Name_Reducer = Width_Class_Name_Slice.reducer;