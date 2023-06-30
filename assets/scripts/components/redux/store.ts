import {configureStore} from "@reduxjs/toolkit"
//Note Import the "default" from "./sidebar_slices"
import {Class_Name_Reducer} from "./sidebar_slices"

export let store = configureStore(
                    {
                        reducer: 
                        {
                            Change: Class_Name_Reducer,
                        }
                    })