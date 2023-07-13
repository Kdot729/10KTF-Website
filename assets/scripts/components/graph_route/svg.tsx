import { useParams } from "react-router-dom"
import { useRef, useEffect} from "react";
import { select } from "d3";
import { Sidebar_Dimensions } from "../../sidebar/screen";
export function SVG_Component(): JSX.Element
{
  let Dim = new Sidebar_Dimensions();
  let Screen_Width = Dim.Current_Screen_Width.current[0]
  let Screen_Height = Dim.Current_Screen_Width.current[1]

  
  //TODO USE the inner.width and inner.height and subtract 50 or 150 based on sidebar instead of hard coding it
  //TODO Need to find a way to get to sidebar width instead of hard coding it
  //TODO Use the "useSelector" to get the class of the sidebar which you can then tell the left position by the class name
  let { NFT } = useParams()
  let SVG_Reference = useRef<SVGSVGElement | null>(null)

  let SVG_Dimensions = {width: `${Screen_Width - 50}px`, height: `${Screen_Height}px`, left: `${50}px`}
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