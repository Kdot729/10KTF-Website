import Sidebar from "./components/sidebar/sidebar"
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
                        <Route path="/*" element={ <Sidebar /> }>



                        </Route>
                    </Routes>
                </Provider>
            </BrowserRouter>
        </>

    )

}
