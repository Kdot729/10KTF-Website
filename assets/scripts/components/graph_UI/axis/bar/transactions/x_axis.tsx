import { scaleBand, ScaleBand } from "d3";
import { useFetch_Array_of_Values } from "../../../../data/custom_hooks/custom_hook";
import { Determine_Width_Accounting_for_Sidebar } from "../../helper";

export function Generate_X_Axis_for_Transactions(): ScaleBand<string>
{
  let Upper_Bound_of_Range = Determine_Width_Accounting_for_Sidebar() * 0.85;

  let [Array_of_Values] = useFetch_Array_of_Values("Address");

  let Extend_The_Graph = innerWidth - Upper_Bound_of_Range
  console.log(Extend_The_Graph)
  console.log("Upper bound",Upper_Bound_of_Range)
  console.log("Inner width",innerWidth)
  return scaleBand()
          .domain(Array_of_Values)
          .range([0, Upper_Bound_of_Range + Extend_The_Graph])
          .paddingInner(0.03)
          .align(0.5);

}

export function Create_X_Axis_Transactions_Bar(): JSX.Element
{
  
  let X_Axis_Generator = Generate_X_Axis_for_Transactions();

  let Height_of_Grid_Line = innerHeight - 85;

  let counter = "0x8b6";
  let Rendered_X_Axis = 
  X_Axis_Generator
  .domain()
  .map((X_Tick_Value: string, index: number): JSX.Element  => 
  {


    //Note Whatever number `translate(0,${Y_Axis_Generator(Y_Tick_Value) - 5})` you're substracting for "y" plug into the y of "Transforming_and_Translating"
    let Transforming_and_Translating = `translate(${X_Axis_Generator(X_Tick_Value)}, -35)`;
    

    let Rotating_X_Tick_Values = `translate(0, ${Height_of_Grid_Line}) rotate(-90)`


    let Shorten_Address = X_Tick_Value.substring(0, 5);

    let Key_Attribute_of_X_Tick = `${X_Tick_Value}-x-tick-${index}`;

    let X_Axis = <g className="x-tick" key={ Key_Attribute_of_X_Tick } transform={ Transforming_and_Translating }>
                        <line y1={ Height_of_Grid_Line - 10 } y2={ Height_of_Grid_Line } stroke={ "#4A4A4A" } strokeWidth={ "1" }/>
                        <text dy="5px" style={{ textAnchor: 'end' }} transform={Rotating_X_Tick_Values} >{ Shorten_Address }</text>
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