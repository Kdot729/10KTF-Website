import { useParams, useOutletContext } from "react-router-dom"
import { select } from "d3";
import { useEffect } from "react";

export function Default_Scatter_Component(props: any) 
{
  let { NFT } = useParams()

  useEffect(() =>
            {
              let Width = props.svg_ref.current.style.width;
              let Height = props.svg_ref.current.style.height;

              console.log(Width)

              let SVG_Selection = select(props.svg_ref.current)
              // console.log(select(SVG_Reference.current))

              SVG_Selection
                        .append("rect")
                        .attr("width", Width)
                        .attr("height", Height)
                        .attr("fill", "blue")
            }
  )

  return (<></>)

}