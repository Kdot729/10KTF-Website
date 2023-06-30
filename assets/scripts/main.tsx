// import * as React from 'react'
// import { render } from "react-dom"
import Sidebar from "./components/sidebar/sidebar"
import { useState, createContext } from "react";
import { store } from "../scripts/components/redux/store"
import { Provider } from "react-redux"
export default function App()
{

       return(
       <>
            <Provider store={store}>
                <Sidebar />
            </Provider>
        </>

    )

}
