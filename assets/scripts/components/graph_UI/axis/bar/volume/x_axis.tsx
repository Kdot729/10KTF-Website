
import { Generate_X_Axis_for_Bar } from "../generic_bar_x_axis";

export function Create_X_Axis_Bar(): JSX.Element
{
  
  let X_Axis_Generator = Generate_X_Axis_for_Bar("Month Year");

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