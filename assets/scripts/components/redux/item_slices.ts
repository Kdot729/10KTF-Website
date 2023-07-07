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
            Change_Links: (state) => 
            {
                console.log(state.item)
                state.item
            }
            
        }
})

export let {} = Item_Slice.actions;
export let Item_Reducer = Item_Slice.reducer;