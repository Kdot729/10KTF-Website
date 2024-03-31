import { Routes, Route } from "react-router-dom"
import { Graph_Component } from "./graph_route/graph_component";
import { Translate_Alias } from "../type_aliases/graph/categories";

export let SVG_Component = (): JSX.Element =>
{
    let Left_Position_for_SVG = 50;
    let Width_of_SVG = innerWidth - Left_Position_for_SVG;
    let Translating_SVG: Translate_Alias = `translate(${Left_Position_for_SVG}, 0)`;

    let Translating_Group_Element: Translate_Alias = `translate(0, 15)`;

    return  (
                <svg width={Width_of_SVG} height={innerHeight} transform={Translating_SVG} className={"svg-position"}>
                    <rect width={Width_of_SVG} height={innerHeight} fill={"pink"}/>
                    <g id={"transforming-svg-container"} transform={ Translating_Group_Element }>
                    <Routes> 
                        <Route path="scatter/:Graph_Classification/:NFT" element={<Graph_Component /> }/>
                        <Route path="bar/:Graph_Classification/:NFT" element={<Graph_Component /> }/>
                        <Route path="heatmap/:Graph_Classification/:NFT" element={ <Graph_Component /> }/>
                    </Routes> 
                    </g>
                </svg>         
            );
};

