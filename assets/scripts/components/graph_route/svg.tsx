import { useParams } from "react-router-dom"
import { useRef, useEffect} from "react";
import { select } from "d3";
import { Sidebar_Dimensions } from "../../sidebar/screen";
import { Selector_for_ClassName_for_Width_of_Sidebar } from "../redux/selector";
export function SVG_Component(): JSX.Element
{
  let Dim = new Sidebar_Dimensions();
  let Screen_Width = Dim.Current_Screen_Width.current[0]
  let Screen_Height = Dim.Current_Screen_Width.current[1]

  let Left_Position_for_SVG = Get_Left_Position_for_SVG();

  //TODO USE the inner.width and inner.height and subtract 50 or 150 based on sidebar instead of hard coding it
  //TODO Need to find a way to get to sidebar width instead of hard coding it
  //TODO Use the "useSelector" to get the class of the sidebar which you can then tell the left position by the class name
  let { NFT } = useParams()
  let SVG_Reference = useRef<SVGSVGElement | null>(null)

  let Width_of_SVG = Screen_Width - Left_Position_for_SVG
  let Height_of_SVG = Screen_Height - Left_Position_for_SVG

  let SVG_Dimensions = {width: `${Width_of_SVG}`, height: `${Height_of_SVG}`, left: `${Left_Position_for_SVG}`}
  useEffect(
            () =>
            {
              let SVG_Selection = select(SVG_Reference.current)
              // console.log(select(SVG_Reference.current))

              // SVG_Selection
              //           .append("rect")
              //           .attr("width", 100)
              //           .attr("height", 100)
              //           .attr("fill", "blue")

              SVG_Selection

            }
            )
  
  return (<>
            <svg ref={SVG_Reference} style={SVG_Dimensions} className={"svg-position"}></svg>
            <h1>{Screen_Width}</h1>
            <h1>{Screen_Height}</h1>
        </>)

}

function Get_Left_Position_for_SVG(): number
{
  let Width_of_Grid = Selector_for_ClassName_for_Width_of_Sidebar();
  console.log("width", Width_of_Grid)

  if (Width_of_Grid == "collapsed")
  {
    return 50;
  }
  else if (Width_of_Grid == "expanded")
  {
    return 150;
  }
}