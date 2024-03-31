import { Route, Routes } from "react-router-dom"
import { Graph_Component } from "./graph_route/graph_component"

export let Router = (): JSX.Element =>
{
    return  (
                <Routes> 
                    <Route path="scatter/:Graph_Classification/:NFT" element={<Graph_Component /> }/>
                    <Route path="bar/:Graph_Classification/:NFT" element={<Graph_Component /> }/>
                    <Route path="heatmap/:Graph_Classification/:NFT" element={ <Graph_Component /> }/>
                </Routes>
            )
}