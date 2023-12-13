import { Get_Graph_Context } from "../../../custom_hooks/graph_context";
import { X_Tick } from "../superclass/x_tick";


export let Create_X_Axis_for_Stacked_Bar = (): JSX.Element =>
{
  let { Type, Function_of_X_Axis } = Get_Graph_Context();

  let First_X_Tick = Function_of_X_Axis.domain()[0];
  //Note Minus 50 because of the sidebar
  let Shift_Right = innerWidth - (innerWidth - 50 - Function_of_X_Axis(First_X_Tick));

  let Ending_Tick_Position = innerHeight - 105;
  let Starting_Tick_Position = Ending_Tick_Position - 10;

  let Render_X_Axis = 
  Function_of_X_Axis
  .domain()
  .map((X_Tick_Value: string): JSX.Element  => 
  {
    let Half_of_the_Width_of_the_Rectangle = Function_of_X_Axis.bandwidth() / 2;
    let Center_Tick_in_the_Middle_of_the_Rectangle = Function_of_X_Axis(X_Tick_Value) + Half_of_the_Width_of_the_Rectangle;

    let Translate_X_Coordinate = Center_Tick_in_the_Middle_of_the_Rectangle + Shift_Right
    let Translate_Group_Element = `translate(${Translate_X_Coordinate}, 70)`;

    return  (
            <g className="x-tick" key={X_Tick_Value} transform={Translate_Group_Element}>
              <X_Tick X_Tick_Value={X_Tick_Value} 
                  Starting_Tick_Position={Starting_Tick_Position} Ending_Tick_Position={Ending_Tick_Position} />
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