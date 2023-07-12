import { useParams } from "react-router-dom"
import { useRef } from "react";
export function Graph_Component() 
{
  let { NFT } = useParams()
  let SVG_Reference = useRef(null)

  console.log("graph", )
  return (<>
            <svg ref={SVG_Reference} className={"SVG-Container"}></svg>
        </>)

}