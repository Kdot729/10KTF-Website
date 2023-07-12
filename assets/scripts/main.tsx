import Sidebar_Container from "./components/sidebar/container/sidebar"
import { store } from "../scripts/components/redux/store"
import { Provider } from "react-redux"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import "../styles/main.css"
import { Basic_Scatter } from "./components/graph_route/basic_scatter"
export default function App()
{

       return(
       <>
            <BrowserRouter>
                <Provider store={store}>
                    <Routes>
                        <Route path="/" element={ <Sidebar_Container /> }>
                            <Route path="/graph">
                                <Route path="/scatter/basic/:NFT" element={ <Basic_Scatter /> }/>
                                <Route path="/bar">
                                    <Route path="/bar/:bar_type/:NFT" element={ <Basic_Scatter /> }/> 
                                </Route>
                            </Route>


                        </Route>
                    </Routes>
                </Provider>
            </BrowserRouter>
        </>

    )

}
