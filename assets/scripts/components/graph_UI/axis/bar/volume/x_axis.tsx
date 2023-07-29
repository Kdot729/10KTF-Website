import { scaleBand, ScaleBand } from "d3";
import { useFetch_Array_of_Values } from "../../../../data/custom_hooks/custom_hook";
import { Determine_Width_Accounting_for_Sidebar } from "../../helper";

export function Generate_X_Axis_Bar(): ScaleBand<string>
{
  let Upper_Bound_of_Range = Determine_Width_Accounting_for_Sidebar() * 0.85;

  let Extend_The_Graph = innerWidth - Upper_Bound_of_Range
  let [Array_of_Values] = useFetch_Array_of_Values("Month Year");

  return scaleBand()
          .domain(Array_of_Values)
          .range([0, Upper_Bound_of_Range + Extend_The_Graph])
          .paddingInner(0.03)
          .align(0.5);

}

export function Create_X_Axis_Bar(): JSX.Element
{
  
  let X_Axis_Generator = Generate_X_Axis_Bar();

  let Height_of_Grid_Line = innerHeight - 85;

  let Rendered_X_Axis = 
  X_Axis_Generator
  .domain()
  .map((X_Tick_Value: string): JSX.Element  => 
  {

    let Half_of_the_Width_of_the_Rectangle = (X_Axis_Generator.bandwidth() / 2);
    let Center_the_Tick_in_the_Middle_of_the_Rectangle = X_Axis_Generator(X_Tick_Value) + Half_of_the_Width_of_the_Rectangle;

    let Transforming_and_Translating = `translate(${Center_the_Tick_in_the_Middle_of_the_Rectangle}, 0)`;
    
    let Key_Attribute_of_X_Tick = `${X_Tick_Value}-x-tick`;

    return (
            <g className="x-tick" key={ Key_Attribute_of_X_Tick } transform={ Transforming_and_Translating }>
              <line y1= {Height_of_Grid_Line - 10} y2={ Height_of_Grid_Line } stroke={ "#4A4A4A" } strokeWidth={ "1" }/>
              <text style={{ textAnchor: 'middle' }} dy=".71em" y={ Height_of_Grid_Line } >{ X_Tick_Value }</text>
            </g>
            );
  })

  return (
          <g className="x-tick-container">
            { Rendered_X_Axis } 
          </g>
          );
}