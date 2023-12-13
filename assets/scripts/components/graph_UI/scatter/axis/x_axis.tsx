import { scaleTime, timeFormat, ScaleTime } from "d3";
import { Determine_Width_Accounting_for_Sidebar } from "../../sizing_graph";
import { useFetch_Array_of_Values } from "../../../../custom_hooks/custom_hook";

export function Generate_X_Axis(): ScaleTime<number, number, never>
{
  let Upper_Bound_of_Range = Determine_Width_Accounting_for_Sidebar();

  let [Array_of_Values] = useFetch_Array_of_Values("X Axis");
  
  return scaleTime()          
          .domain([new Date("2021-10-08T00:00"), new Date()])          
          .range([0, Upper_Bound_of_Range])
          .nice();
}

export function Create_X_Axis(): JSX.Element
{
  let X_Axis_Generator = Generate_X_Axis();

  let Height_of_Grid_Line = innerHeight - 85;

  let Length_of_Ticks = X_Axis_Generator.domain().length;

  let Rendered_X_Axis = 
  X_Axis_Generator
  .domain()
  .map((X_Tick_Value: Date, index: number): JSX.Element => 
  {
    let Month_and_Year_Date = timeFormat("%b-%Y")(X_Tick_Value);
    
    let Transforming_and_Translating = `translate(${X_Axis_Generator(X_Tick_Value)}, 0)`;
    let Key_Attribute_of_X_Tick = `${X_Tick_Value}-x-tick`;

    let X_Tick =  <g className="x-tick" key={ Key_Attribute_of_X_Tick } transform={ Transforming_and_Translating }>
                    <line y2={ Height_of_Grid_Line } stroke={ "#4A4A4A" } strokeWidth={ "1" }/>
                    <text style={ { textAnchor: 'middle' } } dy=".71em" y={ Height_of_Grid_Line }>{ Month_and_Year_Date }</text>
                  </g>;
    return index != (Length_of_Ticks -1 ) ? X_Tick : null
  });

  return  (
          //Delete? ID for g doesn't have any CSS affecting it. It's just useful to help identify the element when testing
          <g id="x-tick-container">
            { Rendered_X_Axis } 
          </g>
          );
};