import { Route, Routes } from "react-router-dom"
import { Graph } from "./graph_UI/graph"

export let Router = (): JSX.Element =>
{
    const Graph_Category_Array = ["scatter", "bar", "heatmap"] as const

    return  (
                <Routes>
                    {Graph_Category_Array.map((Graph_Category) => 
                    {
                        return <Route key={Graph_Category} path={`${Graph_Category}/:Graph_Classification/:NFT`} element={<Graph /> }/>
                    }
                    )}
                </Routes>
            )
}