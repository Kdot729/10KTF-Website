import { scaleTime, ScaleTime, ScaleBand, scaleBand } from "d3";
import { Determine_Width_Accounting_for_Sidebar } from "../../sizing_graph";
import { useFetch_Array_of_Values } from "../../../../custom_hooks/custom_hook";
import { Determine_if_Data_Needs_to_be_Sliced } from "../../../../data/data_functions";
import { X_Tick } from "../../superclass/x_tick";

export function Generate_X_Axis(): ScaleBand<string>
{
  let Upper_Bound_of_Range = Determine_Width_Accounting_for_Sidebar();
  let [X_Axis_Values] = useFetch_Array_of_Values("X Axis");
  
  let Key_of_X_Axis = Object.keys(X_Axis_Values)[0];
  X_Axis_Values = Determine_if_Data_Needs_to_be_Sliced(X_Axis_Values[Key_of_X_Axis]);

  return scaleBand()          
          .domain(X_Axis_Values ?? [0])          
          .range([0, Upper_Bound_of_Range]);
};

export function Create_X_Axis(): JSX.Element
{
  let X_Axis_Generator = Generate_X_Axis();

  let Ending_Tick_Position = innerHeight - 105;
  let Starting_Tick_Position = Ending_Tick_Position - 10;

  let Render_X_Axis = 
  X_Axis_Generator
  .domain()
  .map((X_Tick_Value: string): JSX.Element => 
  {

    let Translate_Group_Element = `translate(${X_Axis_Generator(X_Tick_Value) + 50}, 70)`;

    return  (
            <g className="x-tick" key={X_Tick_Value} transform={Translate_Group_Element}>
              <X_Tick X_Tick_Value={X_Tick_Value} 
                  Starting_Tick_Position={Starting_Tick_Position} Ending_Tick_Position={Ending_Tick_Position} />
            </g>
            );
  });

  return  (
          //Delete? ID for g doesn't have any CSS affecting it. It's just useful to help identify the element when testing
          <g id="x-tick-container">
            { Render_X_Axis } 
          </g>
          );
};