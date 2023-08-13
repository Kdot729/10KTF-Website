import {configureStore} from "@reduxjs/toolkit"
//Note Import the "default" from "./sidebar_slices"
import {Width_Class_Name_Reducer} from "./slices/sidebar_slices"
import { NFT_Reducer } from "./slices/NFT_slices"

export let store = configureStore(
                    {
                        reducer: 
                        {
                            Change_Width_of_Sidebar: Width_Class_Name_Reducer,
                            Active_NFT: NFT_Reducer,

                        }
                    });