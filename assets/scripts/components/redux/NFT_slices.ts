import { createSlice, PayloadAction } from "@reduxjs/toolkit";

let initialState = {
                    //Note Initial value is collapsed because all classes are "collapsed" at the start
                    NFT: "thimble"
                    };

export let NFT_Slice = createSlice({
        name: "Active_NFT",
        initialState,
        reducers:
        {
            Change_Links: (state, action: PayloadAction<string>) => 
            {
                state.NFT = action.payload
            }
            
        }
});

export let {Change_Links} = NFT_Slice.actions;
export let NFT_Reducer = NFT_Slice.reducer;