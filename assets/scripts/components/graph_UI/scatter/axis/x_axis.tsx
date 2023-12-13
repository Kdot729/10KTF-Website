import { X_Tick } from "../../superclass/x_axis/x_tick";
import { Generate_X_Axis } from "../../superclass/x_axis/generate_x_axis";

export function Create_X_Axis(): JSX.Element
{
  let Function_of_X_Axis = Generate_X_Axis();

  //TODO Need to put "First_X_Tick, Shift_Right, Ending_Tick_Position, Starting_Tick_Position" into a function and call it instead of declaring it in every graph
  let First_X_Tick = Function_of_X_Axis.domain()[0];
  //Note Minus 50 because of the sidebar
  let Shift_Right = innerWidth - (innerWidth - 50 - Function_of_X_Axis(First_X_Tick));
  
  let Ending_Tick_Position = innerHeight - 105;
  let Starting_Tick_Position = Ending_Tick_Position - 10;

  let Render_X_Axis = 
  Function_of_X_Axis
  .domain()
  .map((X_Tick_Value: string): JSX.Element => 
  {
    let Translate_X_Coordinate = Function_of_X_Axis(X_Tick_Value) + Shift_Right;
    let Translate_Group_Element = `translate(${Translate_X_Coordinate}, 70)`;

    return  (
              <X_Tick X_Tick_Value={X_Tick_Value} 
                  Starting_Tick_Position={Starting_Tick_Position} Ending_Tick_Position={Ending_Tick_Position} 
                  Translate_Group_Element={Translate_Group_Element}/>
            );
  });

  return  (
          //Delete? ID for g doesn't have any CSS affecting it. It's just useful to help identify the element when testing
          <g id="x-tick-container">
            { Render_X_Axis } 
          </g>
          );
};