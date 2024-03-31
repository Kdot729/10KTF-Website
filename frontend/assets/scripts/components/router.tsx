import { Route, Routes } from "react-router-dom"
import { Graph } from "./graph_UI/graph"

export let Router = (): JSX.Element =>
{
    return  (
                <Routes> 
                    <Route path="scatter/:Graph_Classification/:NFT" element={<Graph /> }/>
                    <Route path="bar/:Graph_Classification/:NFT" element={<Graph /> }/>
                    <Route path="heatmap/:Graph_Classification/:NFT" element={ <Graph /> }/>
                </Routes>
            )
}