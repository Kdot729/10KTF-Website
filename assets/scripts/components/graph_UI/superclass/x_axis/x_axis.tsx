import { Get_Graph_Context } from "../../../../custom_hooks/graph_context";
import { X_Tick } from "./x_tick";
import { Calculate_X_Coordinate } from "./calculate_x_coordinate";
import { tickFormat, timeFormat } from "d3";

export let Create_X_Axis = (): JSX.Element =>
{
  let { Type, Function_of_X_Axis } = Get_Graph_Context();

  let First_X_Tick = Function_of_X_Axis.ticks()[0];
  // //Note Minus 50 because of the sidebar
  let Shift_Right = innerWidth - (innerWidth - 50 - Function_of_X_Axis(First_X_Tick));

  let Ending_Tick_Position = innerHeight - 105;
  let Starting_Tick_Position = Ending_Tick_Position - 11;

  let Render_X_Axis = 
  Function_of_X_Axis
  .ticks()
  .map((X_Tick_Value: string, Index_Number: number): JSX.Element  => 
  {
    //Note X_Tick_Value needs to be a string instead of date object
    let Month_and_Year_Date = timeFormat("%b-%Y")(X_Tick_Value)
    
    let Calculated_X_Coordinate = Calculate_X_Coordinate(Type, Function_of_X_Axis, X_Tick_Value);
    let Translate_X_Coordinate = Calculated_X_Coordinate + Shift_Right;
    let Translate_Group_Element = `translate(${Translate_X_Coordinate}, 70)`;

    //TODO Index is placeholder for key because it's causing problems for scatter. Some transactions occurred at the same time, meaning the key will be the same
    return  (
            <g className="x-tick" key={Index_Number} transform={Translate_Group_Element}>
              <line y1= {Starting_Tick_Position} y2={Ending_Tick_Position} 
                  stroke={"#4A4A4A"} strokeWidth={"1"}/>
              <text style={{ textAnchor: 'middle' }} dy=".71em" y={ Ending_Tick_Position }>{ Month_and_Year_Date }</text>
            </g>
            );
  });

  return(
          //Delete? ID for g doesn't have any CSS affecting it. It's just useful to help identify the element when testing
          <g id="x-tick-container">
            { Render_X_Axis } 
          </g>
        );
};


// function Determine_Y_Parameter_to_Translate(Type: string): number
// {
//   switch (Type)
//   {
//       case "volume":
//           return 0;
//       case "transactions":
//           return -35;
//   };
// };