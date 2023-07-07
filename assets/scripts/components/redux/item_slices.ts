import { createSlice } from "@reduxjs/toolkit";

let initialState = {
                    //Note Initial value is collapsed because all classes are "collapsed" at the start
                    item: "thimble"
                    }

export let Item_Slice = createSlice({
        name: "Active_Item",
        initialState,
        reducers:
        {
            Expand: (state) => 
            {
                state.item = "expanded"
            },
            Collapse: (state) => 
            {
                state.item = "collapsed"
            }
            
        }
})

export let {Expand, Collapse} = Item_Slice.actions;
export let Class_Name_Reducer = Item_Slice.reducer;