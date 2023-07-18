import { useParams, useOutletContext } from "react-router-dom"
// import { select } from "d3";
import { useEffect } from "react";
import { Load_Data } from "../data/data";
// import { Create_Y_Title } from "../graph_UI/title/y_title";
// import { Graph_Title } from "../graph_UI/title/graph_title";
// import { Create_X_Title } from "../graph_UI/title/x_title";
// import { Create_X_Axis, Generate_X_Axis } from "../graph_UI/axis/x_axis";
// import { Create_Y_Axis, Generate_Y_Axis } from "../graph_UI/axis/y_axis";
// import { Create_Background_for_Graph } from "../graph_UI/graph_background";
// import { Plot_Coordinates } from "../graph_UI/coordinates";
import { Extract_Upper_Bound_of_Data} from "../data/manipulation";
export function Default_Scatter_Component(props: any) 
{


  let { NFT } = useParams()
  

  let data = Load_Data(NFT);



  let Upper_Bound = Extract_Upper_Bound_of_Data(data, "ETH");


  useEffect(() =>
            {
              // let Width = props.svg_ref.current.style.width;
              // let Height = props.svg_ref.current.style.height;

              // //Note Get rid of the "px" in the string
              // Width = Number(Width.replace(/[^0-9]/g, ''));
              // Height = Number(Height.replace(/[^0-9]/g, ''));
              
              // let SVG_Selection = select(props.svg_ref.current)

              // let SVG_Selection_Container = SVG_Selection
              //                               .attr('width', Width)
              //                               .attr('height', Height)


              // let Group_Selection = SVG_Selection_Container
              //           .append('g')
              //           .attr("transform", `translate(${50}, ${50})`);

              // Create_X_Title(Group_Selection, Width, Height)
              // Create_Y_Title(Group_Selection, Height);
              // Create_Graph_Title(Group_Selection, Width);


              // let X_Axis_Generator = Generate_X_Axis(Width);
              // Create_X_Axis(Group_Selection, Height, X_Axis_Generator);

              // let Y_Axis_Generator = Generate_Y_Axis(Height, Upper_Bound)
              // Create_Y_Axis(Group_Selection, Y_Axis_Generator);

              // Create_Background_for_Graph(SVG_Selection_Container, Width, Height);
              // Plot_Coordinates(Group_Selection, data, X_Axis_Generator, Y_Axis_Generator);
            }
  )

  return (<></>)

}

async function Bridge_for_Upper_Bound(data: any)
{
  let Upper_Bound = await Extract_Upper_Bound_of_Data(await data, "ETH");

  return Upper_Bound
}