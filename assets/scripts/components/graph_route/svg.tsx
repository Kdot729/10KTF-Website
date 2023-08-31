import { Selector_for_ClassName_for_Width_of_Sidebar } from "../redux/selector";
import { Default_Scatter_Component } from "./default_scatter"
import { Default_Heatmap_Component } from "./default_heatmap"
import { Routes, Route } from "react-router-dom"
import { Stacked_Bar } from "./stacked_bar";
export function SVG_Component(): JSX.Element
{

  let Left_Position_for_SVG = Position_SVG_to_the_Left();
  let Width_of_SVG = innerWidth - Left_Position_for_SVG;
  let Translating_SVG = `translate(${Left_Position_for_SVG}, 0)`

  let Translating_Group_Element = `translate(${50}, ${50})`

  return(
        <>
            <svg width={Width_of_SVG} height={innerHeight} transform={Translating_SVG} className={"svg-position"}>
              {/* <Create_Background_for_Graph /> */}

              {/* Delete? ID for g doesn't have any CSS affecting it. It's just useful to help identify the element when testing */}
              <g id={"transforming-svg-container"} transform={ Translating_Group_Element }>
                  <Routes> 
                    <Route path="scatter/:Type/:NFT" element={<Default_Scatter_Component /> }/>
                    <Route path="bar/:Type/:NFT"  element={< Stacked_Bar /> }/>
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

function Create_Background_for_Graph(): JSX.Element
{
    return(<rect width={innerWidth} height={innerHeight} fill={"#E4ECE8"}/>)
}
