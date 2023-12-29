import { Default_Scatter_Component } from "./default_scatter"
import { Default_Heatmap_Component } from "./default_heatmap"
import { Routes, Route } from "react-router-dom"
import { Stacked_Bar } from "./stacked_bar";
import { Graph_Component } from "./graph_component";

export let SVG_Component = (): JSX.Element =>
{
    let Left_Position_for_SVG = 50;
    let Width_of_SVG = innerWidth - Left_Position_for_SVG;
    let Translating_SVG = `translate(${Left_Position_for_SVG}, 0)`;

    let Translating_Group_Element = `translate(0, 15)`;

    return  (
                <svg width={Width_of_SVG} height={innerHeight} transform={Translating_SVG} className={"svg-position"}>
                    <rect width={Width_of_SVG} height={innerHeight} fill={"pink"}/>
                    <g id={"transforming-svg-container"} transform={ Translating_Group_Element }>
                    <Routes> 
                        <Route path="scatter/:Type/:NFT" element={<Graph_Component /> }/>
                        <Route path="bar/:Type/:NFT" element={<Graph_Component /> }/>
                        <Route path="heatmap/:Type/:NFT" element={ <Graph_Component /> }/>
                    </Routes> 
                    </g>
                </svg>         
            );
};

