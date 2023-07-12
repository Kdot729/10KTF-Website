import Sidebar_Container from "./components/sidebar/container/sidebar"
import { store } from "../scripts/components/redux/store"
import { Provider } from "react-redux"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import "../styles/main.css"
import { Default_Scatter_Component } from "./components/graph_route/default_scatter"
import { Monthly_Volume_Bar_Component } from "./components/graph_route/monthly_volume_bar"
import { Default_Heatmap_Component } from "./components/graph_route/default_heatmap"

export default function App()
{
       return(
       <>
            <BrowserRouter>
                <Provider store={store}>
                    <Routes>
                        <Route path="/" element={ <Sidebar_Container /> }>
                                <Route path="graph/scatter/basic/:NFT" element={ <Default_Scatter_Component /> }/>
                                <Route path="graph/bar/:bar_type/:NFT" element={ <Monthly_Volume_Bar_Component /> }>

                                </Route>
                                <Route path="graph/heatmap/heatmap/:NFT" element={ <Default_Heatmap_Component /> }/> 


                        </Route>
                    </Routes>
                </Provider>
            </BrowserRouter>
        </>

    )

}
