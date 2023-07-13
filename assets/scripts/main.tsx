import Sidebar_Container from "./components/sidebar/container/sidebar"
import { store } from "../scripts/components/redux/store"
import { Provider } from "react-redux"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import "../styles/main.css"
import { SVG_Component } from "./components/graph_route/svg"
export default function App()
{
       return(
       <>
            <BrowserRouter>
                <Provider store={store}>
                <Sidebar_Container />
                    <Routes>
                        <Route path="graph/*" element={ <SVG_Component /> }>
                        </Route>
                    </Routes>
                </Provider>
            </BrowserRouter>
        </>

    )

}
