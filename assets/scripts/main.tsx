// import * as React from 'react'
// import { render } from "react-dom"
import Sidebar from "./components/sidebar/sidebar"
import { useState, createContext } from "react";

export default function App()
{

    function sayHello()
    {
        console.log("ok")
    }

       return(<>
{/* <button className="testing" onClick={sayHello}>Ok</button> */}
       <Sidebar />
       </>

    )

}
