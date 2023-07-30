import { Generate_X_Axis_for_Bar } from "../generic_bar_x_axis";

export function Create_X_Axis_Transactions_Bar(): JSX.Element
{
  
  let X_Axis_Generator = Generate_X_Axis_for_Bar("Address");

  let Height_of_Grid_Line = innerHeight - 85;

  let Rendered_X_Axis = 
  X_Axis_Generator
  .domain()
  .map((X_Tick_Value: string, index: number): JSX.Element  => 
  {

    let Half_of_the_Width_of_the_Rectangle = (X_Axis_Generator.bandwidth() / 2);
    let Center_the_Tick_in_the_Middle_of_the_Rectangle = X_Axis_Generator(X_Tick_Value) + Half_of_the_Width_of_the_Rectangle;

    //Note Whatever number `translate(0,${Y_Axis_Generator(Y_Tick_Value) - 5})` you're substracting for "y" plug into the y of "Transforming_and_Translating"
    let Translate_Group_Element = `translate(${Center_the_Tick_in_the_Middle_of_the_Rectangle}, -35)`;

    let Translate_and_Rotate_X_Tick_Text = `translate(0, ${Height_of_Grid_Line}) rotate(-45)`

    let Shorten_Address = X_Tick_Value.substring(0, 5);

    let Key_Attribute_of_X_Tick = `${X_Tick_Value}-x-tick-${index}`;

    let X_Axis = <g className="x-tick" key={ Key_Attribute_of_X_Tick } transform={ Translate_Group_Element }>
                        <line y1={ Height_of_Grid_Line - 10 } y2={ Height_of_Grid_Line } stroke={ "#4A4A4A" } strokeWidth={ "1" }/>
                        <text dx="2px "dy="15px" style={ { textAnchor: 'end' } } transform={ Translate_and_Rotate_X_Tick_Text } fontSize={ 20 }>{ Shorten_Address }</text>
                      </g>
    
    return (<>
                  { X_Axis }
            </> 
            );
  })

  return (
          <g className="x-tick-container">
            { Rendered_X_Axis } 
          </g>
          );
}