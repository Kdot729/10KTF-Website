import {configureStore} from "@reduxjs/toolkit"
//Note Import the "default" from "./sidebar_slices"
import {Width_Class_Name_Reducer} from "./slices/sidebar_slices"
import { NFT_Reducer } from "./slices/NFT_slices"

//TODO We longer need these reducers. 
//TODO Arrow button was deleted so we don't need Change_Width_of_Sidebar
//TODO Found a React way to change the hrefs so we no longer need Active_NFT. Active_NFT was created pre React
export let store = configureStore(
                    {
                        reducer: 
                        {
                            Change_Width_of_Sidebar: Width_Class_Name_Reducer,
                            Active_NFT: NFT_Reducer,

                        }
                    });