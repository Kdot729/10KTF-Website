import Sidebar_Container from "./components/sidebar/container/sidebar"
import { store } from "../scripts/components/redux/store"
import { Provider } from "react-redux"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import "../styles/main.css"
import { Default_Scatter } from "./components/graph_route/default_scatter"
import { Monthly_Volume_Bar } from "./components/graph_route/monthly_volume_bar"
export default function App()
{

       return(
       <>
            <BrowserRouter>
                <Provider store={store}>
                    <Routes>
                        <Route path="/" element={ <Sidebar_Container /> }>
                                <Route path="graph/scatter/basic/:NFT" element={ <Default_Scatter /> }/>
                                <Route path="graph/bar/:bar_type/:NFT" element={ <Monthly_Volume_Bar /> }/> 


                        </Route>
                    </Routes>
                </Provider>
            </BrowserRouter>
        </>

    )

}
