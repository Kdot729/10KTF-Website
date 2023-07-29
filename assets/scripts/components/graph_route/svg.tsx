import { useRef } from "react";
import { Selector_for_ClassName_for_Width_of_Sidebar } from "../redux/selector";
import { Default_Scatter_Component } from "./default_scatter"
import { Monthly_Volume_Bar_Component } from "./monthly_volume_bar"
import { Default_Heatmap_Component } from "./default_heatmap"
import { Transactions_Bar_Component } from "./transactions_bar"
import { Routes, Route } from "react-router-dom"
import { Create_Titles_for_Graph } from "../sidebar/container/titles";
import { Create_Background_for_Graph } from "../graph_UI/graph_background";
import { Routing_Bar } from "./routing_bar";
export function SVG_Component(): JSX.Element
{

  let Left_Position_for_SVG = Position_SVG_to_the_Left();
  let Width_of_SVG = innerWidth - Left_Position_for_SVG;
  let Translating_SVG = `translate(${Left_Position_for_SVG}, 0)`

  let Transforming_and_Translating_for_Group_Element = { transform: `translate(${50}px, ${50}px)` }

  return(
        <>
            <svg width={Width_of_SVG} height={innerHeight} transform={Translating_SVG} className={"svg-position"}>
              {/* <Create_Background_for_Graph /> */}
              <g className={"transforming-container"} style={Transforming_and_Translating_for_Group_Element}>
                  <Routes> 
                    <Route path="scatter/:Type/:NFT" element={<Default_Scatter_Component /> }/>
                    <Route path="bar/:Type/:NFT" element={ <Routing_Bar /> }/>
                    {/* <Route path="bar/:Type/:NFT" element={ <Transactions_Bar_Component /> }/> */}
                    {/* <Route path="bar/:Type/:NFT" element={ <Monthly_Volume_Bar_Component /> }/> */}
                    <Route path="heatmap/:Type/:NFT" element={ <Default_Heatmap_Component /> }/>

                  </Routes> 
              </g>
            </svg>         
        </>
        )

}

function Position_SVG_to_the_Left(): number
{
  let Current_Classname_of_Sidebar = Selector_for_ClassName_for_Width_of_Sidebar();

  if (Current_Classname_of_Sidebar == "collapsed")
  {
    return 50;
  }
  else if (Current_Classname_of_Sidebar == "expanded")
  {
    return 150;
  }
}
