import Sidebar_Container from "./components/sidebar/sidebar"
import { store } from "../scripts/components/redux/store"
import { Provider } from "react-redux"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import "../styles/main.css"
import { SVG_Component } from "./components/graph_route/svg"
import { useState, useEffect } from "react"
export default function App()
{

    const [dimensions, setDimensions] = useState({Height: innerHeight, Width: innerWidth})

    useEffect(() => {
                    function handleResize() 
                    {
                        setDimensions({Height: innerHeight, Width: innerWidth})
                    };  
                        window.addEventListener('resize', handleResize)
                    });

    
    let Cover_Leftover_Sidebar_Space_Style =    {
                                                    backgroundColor: "#E4ECE8",
                                                    height: `${innerHeight}px`,
                                                    width: "50px",
                                                    zIndex: "-999",
                                                    // overflow: "hidden"
                                                };

    return(
        <>
            <BrowserRouter>
                <Provider store={store}>
                <Sidebar_Container />

                {/* The div is covering the white part because we don't have enought images to fill the sidebar */}
                <div style={ Cover_Leftover_Sidebar_Space_Style }></div>
                    <Routes>
                        <Route path="graph/*" element={ <SVG_Component /> }>
                        </Route>
                    </Routes>
                </Provider>
            </BrowserRouter>
        </>
        )
};
