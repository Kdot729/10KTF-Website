import {configureStore} from "@reduxjs/toolkit"
//Note Import the "default" from "./sidebar_slices"
import {Width_Class_Name_Reducer} from "./sidebar_slices"
import { Item_Reducer } from "./item_slices"

export let store = configureStore(
                    {
                        reducer: 
                        {
                            Change_All_Sidebar_Classes: Width_Class_Name_Reducer,
                            Active_Item: Item_Reducer,

                        }
                    })