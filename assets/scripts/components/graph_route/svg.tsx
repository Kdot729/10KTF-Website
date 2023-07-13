import { useParams } from "react-router-dom"
import { useRef, useEffect} from "react";
import { select } from "d3";
import { Sidebar_Dimensions } from "../../sidebar/screen";
export function SVG_Component(): JSX.Element
{
  let Dim = new Sidebar_Dimensions();
  let width = Dim.Current_Screen_Width.current[0]
  let height = Dim.Current_Screen_Width.current[1]
  //TODO USE the inner.width and inner.height and subtract 50 or 150 based on sidebar instead of hard coding it
  //TODO Need to find a way to get to sidebar width instead of hard coding it
  let { NFT } = useParams()
  let SVG_Reference = useRef<SVGSVGElement | null>(null)

  let SVG_Dimensions = {width: `${width - 50}px`, height: `${height}px`, left: `${50}px`}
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
            <h1>{width}</h1>
            <h1>{height}</h1>
        </>)

}