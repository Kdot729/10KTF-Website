import { Returning_Graph_Type_From_useParams } from "../helper";
import { Getting_Context } from "../../../graph_route/bar/context";
export function Create_X_Axis_Transactions_Bar(): JSX.Element
{

  let {Type, Function_of_X_Axis, Function_of_Y_Axis}= Getting_Context();

  // let { Function_of_X_Axis, Type } = properties;

  let Height_of_Grid_Line = innerHeight - 85;

  let Rendered_X_Axis = 
  Function_of_X_Axis
  .domain()
  .map((X_Tick_Value: string): JSX.Element  => 
  {
    let Half_of_the_Width_of_the_Rectangle = (Function_of_X_Axis.bandwidth() / 2);
    let Center_the_Tick_in_the_Middle_of_the_Rectangle = Function_of_X_Axis(X_Tick_Value) + Half_of_the_Width_of_the_Rectangle;

    let Translate_X_Group_Element = `translate(${Center_the_Tick_in_the_Middle_of_the_Rectangle}, ${ Determine_Y_Parameter_to_Transalte(Type)})`;

    let Key_Attribute_of_X_Tick = `${X_Tick_Value}-x-tick`;

        return (
          <g className="x-tick" key={ Key_Attribute_of_X_Tick } transform={ Translate_X_Group_Element }>
            <line y1= {Height_of_Grid_Line - 10} y2={ Height_of_Grid_Line } stroke={ "#4A4A4A" } strokeWidth={ "1" }/>
            { Translate_and_Rotate_X_Tick_Text(Type, X_Tick_Value, Height_of_Grid_Line)}

          </g>
          );
  });

  return(
          <g className="x-tick-container">
            { Rendered_X_Axis } 
          </g>
        );
};

function Translate_and_Rotate_X_Tick_Text(Type: string, X_Tick_Value: string, Height_of_Grid_Line: number): JSX.Element
{

  if (Type == "transactions")
  {
    let Translate_and_Rotate_X_Tick_Text = `translate(0, ${Height_of_Grid_Line}) rotate(-45)`
    let Shorten_Address = X_Tick_Value.substring(0, 5);   
    return <text dx="2px "dy="15px" style={ { textAnchor: 'end' } } transform={ Translate_and_Rotate_X_Tick_Text } fontSize={ 20 }>{ Shorten_Address }</text>;
  }
  else if(Type == "volume")
  {
    return <text style={{ textAnchor: 'middle' }} dy=".71em" y={ Height_of_Grid_Line } >{ X_Tick_Value }</text>;
  }
}

function Determine_Y_Parameter_to_Transalte(Type: string): number
{
    
  switch (Type)
  {
      case "volume":
          return 0;
      case "transactions":
          return -35;
  };
}

