import Sidebar_Container from "./components/sidebar/container/sidebar"
import { store } from "../scripts/components/redux/store"
import { Provider } from "react-redux"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import "../styles/main.css"

export default function App()
{

       return(
       <>
            <BrowserRouter>
                <Provider store={store}>
                    <Routes>
                        <Route path="/*" element={ <Sidebar_Container /> }>



                        </Route>
                    </Routes>
                </Provider>
            </BrowserRouter>
        </>

    )

}
