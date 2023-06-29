import Arrow_Grid from "./grids/arrow"
import Tool_Grid from "./grids/tool"
import Collection1_Grid from "./grids/collection1"
import Collection2_Grid from "./grids/collection2"
import Collection3_Grid from "./grids/collection3"
import Misc_Grid from "./grids/misc"
import { createContext, useContext, useState, useRef, useEffect, ReactNode } from "react";
import Images_Generator from "./images_generator"
import "../../../styles/main.css"
import "./grids/grid_container"
import Grid_Container from "./grids/grid_container"
import {Provider} from "react-redux";
import store from "../redux/store"

export default function Sidebar(properties: any)
{
    useEffect(() => {
        console.log(store)
      })

    return(
            <Provider store={store}>
                <Grid_Container>
                    <Arrow_Grid />
                    <Tool_Grid />
                    <Collection1_Grid />
                    <Collection2_Grid />
                    <Collection3_Grid />
                    <Misc_Grid />
                </Grid_Container>
            </Provider>

    )


}


