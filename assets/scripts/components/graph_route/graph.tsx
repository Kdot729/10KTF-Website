import { useParams } from "react-router-dom"
import { useRef, useEffect} from "react";
import { select } from "d3";

export function Graph_Component(): JSX.Element
{
  let { NFT } = useParams()
  let SVG_Reference = useRef<SVGSVGElement | null>(null)

  useEffect(
            () =>
            {
              console.log(select(SVG_Reference.current))
            }
            )
  
  return (<>
            <svg ref={SVG_Reference} className={"svg-container"}></svg>
        </>)

}