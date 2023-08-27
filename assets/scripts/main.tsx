import Sidebar_Container from "./components/sidebar/sidebar"
import { store } from "../scripts/components/redux/store"
import { Provider } from "react-redux"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import "../styles/main.css"
import { SVG_Component } from "./components/graph_route/svg"
export default function App()
{

    let Cover_Leftover_Sidebar_Space_Style = {
                    backgroundColor: "#E4ECE8",
                    //Note 50 because each image is 50px. 5 because there's 5 NFT categories
                    height: `${innerHeight - (50 * 5)}px`,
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

}
