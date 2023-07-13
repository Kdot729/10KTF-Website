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

              //TODO Width and Height has "px" included which is why we can't used in the arithmetic operation
              console.log(Width, Height)

              let SVG_Selection = select(props.svg_ref.current)
              // console.log(select(SVG_Reference.current))

              let SVG_Selection_Container = SVG_Selection
                        // .append("rect")
                        .attr('width', Width)
                        .attr('height', Height)
                        // .attr("fill", "#E4ECE8")
                        // .lower()

              let Group = SVG_Selection_Container
                        .append('g')
                        .attr("transform", `translate(${50}, ${50})`)

              let Y =        Group
                      //Note Add y-axis title
                      .append("text")
                      .attr("class", "y-axis-title")
                      .attr("fill", "black")
                      .text("ETH")

                      //Note Rotate y-axis title. First, "translate" it into the position you want, then "rotate" it
                      .attr("transform", `translate(${-(50 / 2)}, ${(960 / 2)}) rotate(-90)`)
                      
                      
                      let Title =     Group
                    //Note Add graph title
                    .append("text")
                    .attr("class", "graph-title")
                    .attr("x", 1656 / 2)
                    .attr("y", -25)
                    .text("Tool"); 


                    let X =   Group
                    .append("text")
                    .attr("class", "x-axis-title")
                     // .attr("fill", "black")
                    .attr("x", 1656 / 2)
                    .attr("y", 960 - 55)
                    .text("Date"); 

                    SVG_Selection_Container                       
                    .append("rect")
                    .attr('width', Width)
                    .attr('height', 960)
                    .attr("fill", "#E4ECE8")  
                    .lower()

            }
  )

  return (<></>)

}