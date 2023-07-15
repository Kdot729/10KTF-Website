import { useParams, useOutletContext } from "react-router-dom"
import { select } from "d3";
import { useEffect } from "react";
import { Load_Data } from "../data/data";
import * as d3 from "d3";
import { Create_Y_Title } from "../graph_UI/y_title";
import { Create_Graph_Title } from "../graph_UI/graph_title";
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


              let Group_Selection = SVG_Selection_Container
                        .append('g')
                        .attr("transform", `translate(${50}, ${50})`);

              Create_Y_Title(Group_Selection, Height);
                      
                      
              Create_Graph_Title(Group_Selection, Width)


              let X_Title = Group_Selection
                    .append("text")
                    .attr("class", "x-axis-title")
                     // .attr("fill", "black")
                    .attr("x", Width / 2)
                    .attr("y", Height - 55)
                    .text("Date"); 



              
              let X_Axis_Generator = d3.scaleTime()          
                                    .domain([new Date("2021-10-08T00:00"), new Date()])
                                                
                                    //! Times 0.95 to fit as many dates as possible. Hardcoded it
                                    .range([0, Width* 0.95]);

              console.log(X_Axis_Generator.domain())
              SVG_Selection_Container
              .append('g')
              .attr('class', "x-axis")
              //Note Position x-axis at the bottom of the graph
              .attr("transform", `translate(0, ${Height})`)
              .call(X_Axis_Generator as any)

              let Y_Axis_Generator = d3.scaleLinear()
                    .domain([0, 50])
                    .range([Height, 0]);

              SVG_Selection_Container
              .append('g')
              .attr('class', "y-axis")
              .attr("transform", `translate(0, 0)`)
              .call(Y_Axis_Generator as any)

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