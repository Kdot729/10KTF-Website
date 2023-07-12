import { useParams } from "react-router-dom"
import { useRef, useEffect} from "react";
import { select } from "d3";
import { Sidebar_Dimensions } from "../../sidebar/screen";
export function SVG_Component(): JSX.Element
{
  let Dim = new Sidebar_Dimensions();
  let width = Dim.Current_Screen_Width.current[0]
  let height = Dim.Current_Screen_Width.current[1]
  //TODO Large Screen: width 1423, height 731. Only on Google
  //TODO Small Screen: width 1067, height 531. Only on Google
  let { NFT } = useParams()
  let SVG_Reference = useRef<SVGSVGElement | null>(null)

  let SVG_Dimensions = {width: `${1983}px`, height: `${1080}px`, left: `${50}px`}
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