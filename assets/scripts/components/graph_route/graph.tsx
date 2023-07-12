import { useParams } from "react-router-dom"
import { useRef, useEffect} from "react";
import { select } from "d3";

export function Graph_Component(): JSX.Element
{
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
            <svg ref={SVG_Reference} style={SVG_Dimensions} className={"svg-container svg-graph"}></svg>
        </>)

}