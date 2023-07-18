import { useParams } from "react-router-dom"
import { useRef, useEffect} from "react";
import { select } from "d3";
import { Sidebar_Dimensions } from "../../sidebar/screen";
import { Selector_for_ClassName_for_Width_of_Sidebar } from "../redux/selector";
import { Default_Scatter_Component } from "./default_scatter"
import { Monthly_Volume_Bar_Component } from "./monthly_volume_bar"
import { Default_Heatmap_Component } from "./default_heatmap"
import { Transactions_Bar_Component } from "./transactions_bar"
import { Routes, Route } from "react-router-dom"
import { Outlet } from "react-router-dom"
import { Graph_Title } from "../graph_UI/title/graph_title";
import { X_Title } from "../graph_UI/title/x_title";
import { Y_Title } from "../graph_UI/title/y_title";
// import { Group_Titles_Component } from "../graph_UI/group";

export function SVG_Component(): JSX.Element
{


  let Dimensions = new Sidebar_Dimensions();
  let Screen_Width = Dimensions.Current_Screen_Width.current[0];
  let Width_of_Height = Dimensions.Current_Screen_Width.current[1];
  let Left_Position_for_SVG = Get_Left_Position_for_SVG();
  let Width_of_SVG = Screen_Width - Left_Position_for_SVG;
  let SVG_Dimensions = {width: `${Width_of_SVG}`, height: `${Width_of_Height}`, left: `${Left_Position_for_SVG}`};


  let { NFT } = useParams()
  let SVG_Reference = useRef<SVGSVGElement | null>(null)

  let Transforming_and_Translating = { transform: `translate(${50}px, ${50}px)` }

  // let Style = {
  //   bottom: "0px",
  //   left: "50%",
  //   maxWidth:'450px',
  //   zIndex: 1,
  // }
  return (<>

            <svg ref={SVG_Reference} style={SVG_Dimensions} className={"svg-position"}>
              <g className={"transforming-container"} style={Transforming_and_Translating}>
                <g className="graph-titles">
                <Graph_Title />
                <X_Title />
                <Y_Title />
                </g>
              </g>
            </svg>









            
            {/* <Routes>
            
            <Route path="scatter/basic/:NFT" element={<Default_Scatter_Component svg_ref={SVG_Reference} /> }/>
            <Route path="bar/volume/:NFT" element={ <Monthly_Volume_Bar_Component svg_ref={SVG_Reference} /> }/>
            <Route path="bar/transactions/:NFT" element={ <Transactions_Bar_Component svg_ref={SVG_Reference} /> }/>
            <Route path="heatmap/heatmap/:NFT" element={ <Default_Heatmap_Component svg_ref={SVG_Reference} /> }/> 
            </Routes> */}
            
            
                    
        </>)

}

function Get_Left_Position_for_SVG(): number
{
  let Width_of_Grid = Selector_for_ClassName_for_Width_of_Sidebar();

  if (Width_of_Grid == "collapsed")
  {
    return 50;
  }
  else if (Width_of_Grid == "expanded")
  {
    return 150;
  }
}
