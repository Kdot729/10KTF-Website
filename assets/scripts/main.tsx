import Sidebar from "./components/sidebar/sidebar"
import { store } from "../scripts/components/redux/store"
import { Provider } from "react-redux"
import "../styles/main.css"

export default function App()
{

       return(
       <>
            <Provider store={store}>
                <Sidebar />
            </Provider>
        </>

    )

}
