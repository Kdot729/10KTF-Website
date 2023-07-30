import { Determine_Width_Accounting_for_Sidebar } from "../helper";
import { useFetch_Array_of_Values } from "../../../data/custom_hooks/custom_hook";
import { scaleBand, ScaleBand } from "d3";
import { Returning_Graph_Type_From_useParams } from "../helper";

let Type = Returning_Graph_Type_From_useParams();

export function Generate_X_Axis_for_Bar(Index_Dictionary: string): ScaleBand<string>
{
  let Upper_Bound_Accounting_for_Sidebar_Width = Determine_Width_Accounting_for_Sidebar();
  let [Array_of_Values] = useFetch_Array_of_Values(Index_Dictionary);

  //TODO Limit the amount of bar so it's now a mess. Testing. Delete later
  Array_of_Values = Array_of_Values.slice(0, 4);


  return scaleBand()
          .domain(Array_of_Values)
          .range([0, Upper_Bound_Accounting_for_Sidebar_Width])
          .paddingInner(0.03)
          .align(0.5);

};

export function Create_X_Axis_Transactions_Bar(properties: any): JSX.Element
{
  
  let X_Axis_Generator = Generate_X_Axis_for_Bar(properties.index_dictionary);

  let Height_of_Grid_Line = innerHeight - 85;

  let Rendered_X_Axis = 
  X_Axis_Generator
  .domain()
  .map((X_Tick_Value: string): JSX.Element  => 
  {
    let Half_of_the_Width_of_the_Rectangle = (X_Axis_Generator.bandwidth() / 2);
    let Center_the_Tick_in_the_Middle_of_the_Rectangle = X_Axis_Generator(X_Tick_Value) + Half_of_the_Width_of_the_Rectangle;

     //Note Whatever number `translate(0,${Y_Axis_Generator(Y_Tick_Value) - 5})` you're substracting for "y" plug into the y of "Transforming_and_Translating"
     let Translate_Group_Element = `translate(${Center_the_Tick_in_the_Middle_of_the_Rectangle}, ${Determine_Y_Parameter_for_Translate()})`;

     let Key_Attribute_of_X_Tick = `${X_Tick_Value}-x-tick`;

         return (
            <g className="x-tick" key={ Key_Attribute_of_X_Tick } transform={ Translate_Group_Element }>
              <line y1= {Height_of_Grid_Line - 10} y2={ Height_of_Grid_Line } stroke={ "#4A4A4A" } strokeWidth={ "1" }/>
              { }
              {/* <text style={{ textAnchor: 'middle' }} dy=".71em" y={ Height_of_Grid_Line } >{ X_Tick_Value }</text> */}
            </g>
            );
  });

  return(
          <g className="x-tick-container">
            { Rendered_X_Axis } 
          </g>
        );
};


function Determine_Y_Parameter_for_Translate()
{
  switch (Type)
  {
    case "transactions":
      return 0;
    case "volume":
      return -35;
  }
}

function Determine_Translate_and_Rotate_X_Tick_Text(Height_of_Grid_Line: number): string
{
  
  if (Type == "transactions")
  {   
    let Translate_and_Rotate_X_Tick_Text = `translate(0, ${Height_of_Grid_Line}) rotate(-45)`
    return Translate_and_Rotate_X_Tick_Text;
  }
  else if(Type == "volume")
  {
    let Translate_and_Rotate_X_Tick_Text = `translate(0,0) rotate(0)`
    return Translate_and_Rotate_X_Tick_Text;
  }
}

function Determine_Text(X_Tick_Value: string, Height_of_Grid_Line: number): JSX.Element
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



//     let Translate_and_Rotate_X_Tick_Text = `translate(0, ${Height_of_Grid_Line}) rotate(-45)`

//     let Shorten_Address = X_Tick_Value.substring(0, 5);



//                         <text dx="2px "dy="15px" style={ { textAnchor: 'end' } } transform={ Translate_and_Rotate_X_Tick_Text } fontSize={ 20 }>{ Shorten_Address }</text>
    
//     return (<>
//                   { X_Axis }
//             </> 
//             );
//   })

//!---Separate

//               <text style={{ textAnchor: 'middle' }} dy=".71em" y={ Height_of_Grid_Line } >{ X_Tick_Value }</text>

