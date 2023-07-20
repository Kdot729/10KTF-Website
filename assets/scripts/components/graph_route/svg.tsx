import { useParams } from "react-router-dom"
import { useRef, useEffect} from "react";
import { Selector_for_ClassName_for_Width_of_Sidebar } from "../redux/selector";
import { Default_Scatter_Component } from "./default_scatter"
import { Monthly_Volume_Bar_Component } from "./monthly_volume_bar"
import { Default_Heatmap_Component } from "./default_heatmap"
import { Transactions_Bar_Component } from "./transactions_bar"
import { Routes, Route } from "react-router-dom"
import { Outlet } from "react-router-dom"
import { Create_Titles_for_Graph } from "../sidebar/container/titles";
import { Create_Background_for_Graph } from "../graph_UI/graph_background";
import { X_Axis } from "../graph_UI/axis/x_axis";
import { Create_Y_Axis } from "../graph_UI/axis/y_axis";
export function SVG_Component(): JSX.Element
{

  let Left_Position_for_SVG = Position_SVG_to_the_Left();
  let Width_of_SVG = innerWidth - Left_Position_for_SVG;
  let SVG_Dimensions = {width: `${Width_of_SVG}`, height: `${innerHeight}`, left: `${Left_Position_for_SVG}`};

  let { NFT } = useParams()
  let SVG_Reference = useRef<SVGSVGElement | null>(null)

  let Transforming_and_Translating = { transform: `translate(${50}px, ${50}px)` }

  return (<>

            <svg ref={SVG_Reference} style={SVG_Dimensions} className={"svg-position"}>
              {/* <Create_Background_for_Graph /> */}
              <g className={"transforming-container"} style={Transforming_and_Translating}>
                <Create_Titles_for_Graph />
                  <Routes> 
                    <Route path="scatter/basic/:NFT" element={<Default_Scatter_Component /> }/>
                    <Route path="bar/volume/:NFT" element={ <Monthly_Volume_Bar_Component svg_ref={SVG_Reference} /> }/>
                    <Route path="bar/transactions/:NFT" element={ <Transactions_Bar_Component svg_ref={SVG_Reference} /> }/>
                    <Route path="heatmap/heatmap/:NFT" element={ <Default_Heatmap_Component svg_ref={SVG_Reference} /> }/>
                  </Routes> 
                {/* <X_Axis />
                <Create_Y_Axis /> */}
              </g>
            </svg>

            
            {/* <Routes>
            
            <Route path="scatter/basic/:NFT" element={<Default_Scatter_Component /> }/> */}
            {/* <Route path="bar/volume/:NFT" element={ <Monthly_Volume_Bar_Component svg_ref={SVG_Reference} /> }/>
            <Route path="bar/transactions/:NFT" element={ <Transactions_Bar_Component svg_ref={SVG_Reference} /> }/>
            <Route path="heatmap/heatmap/:NFT" element={ <Default_Heatmap_Component svg_ref={SVG_Reference} /> }/>  */}
            {/* </Routes> */}
            
            
                    
        </>)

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
