import { Get_Graph_Context } from "../../../custom_hooks/graph_context";

function Translate_and_Rotate_X_Tick_Text(Type: string, X_Tick_Value: string, Height_of_Grid_Line: number): JSX.Element
{

  if (Type == "transactions")
  {
    let Translate_and_Rotate_X_Tick_Text = `translate(0, ${Height_of_Grid_Line}) rotate(-45)`;
    let Shorten_Address = X_Tick_Value.substring(0, 5);   
    return <text dx="2px "dy="15px" style={ { textAnchor: 'end' } } transform={ Translate_and_Rotate_X_Tick_Text } fontSize={ 20 }>{ Shorten_Address }</text>;
  }
  else if (Type == "volume")
  {
    return <text style={{ textAnchor: 'middle' }} dy=".71em" y={ Height_of_Grid_Line } >{ X_Tick_Value }</text>;
  };
};

function Determine_Y_Parameter_to_Translate(Type: string): number
{
  switch (Type)
  {
      case "volume":
          return 0;
      case "transactions":
          return -35;
  };
};

export function Create_X_Axis_for_Stacked_Bar(): JSX.Element
{

    let { Type, Function_of_X_Axis }= Get_Graph_Context();
    console.log("🚀 ~ file: new_stacked_bar_x_axis.tsx:33 ~ Type:", Type);


//   let Height_of_Grid_Line = innerHeight - 85;

//   let Rendered_X_Axis = 
//   Function_of_X_Axis
//   .domain()
//   .map((X_Tick_Value: string): JSX.Element  => 
//   {
//     let Half_of_the_Width_of_the_Rectangle = (Function_of_X_Axis.bandwidth() / 2);
//     let Center_the_Tick_in_the_Middle_of_the_Rectangle = Function_of_X_Axis(X_Tick_Value) + Half_of_the_Width_of_the_Rectangle;

//     let Translate_X_Group_Element = `translate(${Center_the_Tick_in_the_Middle_of_the_Rectangle}, ${ Determine_Y_Parameter_to_Translate(Type)})`;

//     let Key_Attribute_of_X_Tick = `${X_Tick_Value}-x-tick`;

//         return (
//           <g className="x-tick" key={ Key_Attribute_of_X_Tick } transform={ Translate_X_Group_Element }>
//             <line y1= {Height_of_Grid_Line - 10} y2={ Height_of_Grid_Line } stroke={ "#4A4A4A" } strokeWidth={ "1" }/>
//             { Translate_and_Rotate_X_Tick_Text(Type, X_Tick_Value, Height_of_Grid_Line)}

//           </g>
//           );
//   });

  return(
          //Delete? ID for g doesn't have any CSS affecting it. It's just useful to help identify the element when testing
          <g id="x-tick-container">
            {/* { Rendered_X_Axis }  */}
          </g>
        );
};