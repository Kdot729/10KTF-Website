import Sidebar_Container from "./components/sidebar/container/sidebar"
import { store } from "../scripts/components/redux/store"
import { Provider } from "react-redux"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import "../styles/main.css"
import { Default_Scatter_Component } from "./components/graph_route/default_scatter"
import { Monthly_Volume_Bar_Component } from "./components/graph_route/monthly_volume_bar"
import { Default_Heatmap_Component } from "./components/graph_route/default_heatmap"
import { Transactions_Bar_Component } from "./components/graph_route/transactions_bar"
import { Graph_Component } from "./components/graph_route/graph"
export default function App()
{
       return(
       <>
            <BrowserRouter>
                <Provider store={store}>
                <Sidebar_Container />
                    <Routes>
                        {/* <Route path="/" element={ <Sidebar_Container /> }> */}

                                <Route path="graph" element={ <Graph_Component /> }>

                                <Route path="scatter/basic/:NFT" element={ <Default_Scatter_Component /> }/>
                                <Route path="bar/volume/:NFT" element={ <Monthly_Volume_Bar_Component /> }/>
                                <Route path="bar/transactions/:NFT" element={ <Transactions_Bar_Component /> }/>
                                <Route path="heatmap/heatmap/:NFT" element={ <Default_Heatmap_Component /> }/> 
                                </Route>


                        {/* </Route> */}
                    </Routes>
                </Provider>
            </BrowserRouter>
        </>

    )

}
