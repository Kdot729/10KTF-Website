import { useParams, useOutletContext } from "react-router-dom"
import { select } from "d3";
import { useEffect } from "react";
import { Load_Data } from "../data/data";
export function Default_Scatter_Component(props: any) 
{


  let { NFT } = useParams()
  Load_Data(NFT);

  useEffect(() =>
            {
              let Width = props.svg_ref.current.style.width;
              let Height = props.svg_ref.current.style.height;

              //Note Get rid of the "px" in the string
              Width = Number(Width.replace(/[^0-9]/g, ''));
              Height = Number(Height.replace(/[^0-9]/g, ''));
              
              //TODO Width and Height has "px" included which is why we can't used in the arithmetic operation
              console.log(Width, Height)



              let SVG_Selection = select(props.svg_ref.current)

              let SVG_Selection_Container = SVG_Selection
                                            .attr('width', Width)
                                            .attr('height', Height)


              let Append_Group = SVG_Selection_Container
                        .append('g')
                        .attr("transform", `translate(${50}, ${50})`)

              let Y_Title = Append_Group
                      //Note Add y-axis title
                      .append("text")
                      .attr("class", "y-axis-title")
                      .attr("fill", "black")
                      .text("ETH")

                      //Note Rotate y-axis title. First, "translate" it into the position you want, then "rotate" it
                      .attr("transform", `translate(${-(50 / 2)}, ${(Height / 2)}) rotate(-90)`)
                      
                      
              let Graph_Title = Append_Group
                    //Note Add graph title
                    .append("text")
                    .attr("class", "graph-title")
                    .attr("x", Width / 2)
                    .attr("y", -25)
                    .text("Tool"); 


              let X_Title = Append_Group
                    .append("text")
                    .attr("class", "x-axis-title")
                     // .attr("fill", "black")
                    .attr("x", Width / 2)
                    .attr("y", Height - 55)
                    .text("Date"); 

              SVG_Selection_Container                       
                    .append("rect")
                    .attr('width', Width)
                    .attr('height', Height)
                    .attr("fill", "#E4ECE8")  
                    .lower()

            }
  )

  return (<></>)

}