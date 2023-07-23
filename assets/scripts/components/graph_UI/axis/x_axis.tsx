import { scaleTime, timeFormat, scaleBand } from "d3";
import { Selector_for_ClassName_for_Width_of_Sidebar } from "../../redux/selector";
import { useFetch_Array_of_Values } from "../../data/custom_hooks/custom_hook";
export function Generate_X_Axis()
{
  let Upper_Bound_of_Range = Determine_Width_Accounting_for_Sidebar() * 0.85

  return scaleTime()          
          .domain([new Date("2021-10-08T00:00"), new Date()])          
          .range([0, Upper_Bound_of_Range])
          .nice();



}


export function Create_X_Axis()
{
  
  let X_Axis_Generator = Generate_X_Axis();

  let Height_of_Grid_Line = innerHeight - 85;

  //Important Might have to have ".domain" instead of ".ticks" when using "scaleBand"
  let Rendered_X_Axis = 
  X_Axis_Generator
  .ticks()
  .map(X_Tick_Value => 
  {
    let Month_and_Year_Date = timeFormat("%b-%Y")(X_Tick_Value);
    
    let Transforming_and_Translating = `translate(${X_Axis_Generator(X_Tick_Value)}, 0)`;
    let Key_Attribute_of_X_Tick = `${X_Tick_Value}-x-tick`;

    return (
            <g className="x-tick" key={ Key_Attribute_of_X_Tick } transform={ Transforming_and_Translating }>
              <line y2={ Height_of_Grid_Line } stroke={ "#4A4A4A" } strokeWidth={ "1" }/>
              <text style={ { textAnchor: 'middle' } } dy=".71em" y={ Height_of_Grid_Line }>{ Month_and_Year_Date }</text>
            </g>
            )
  })

  return (
          <g className="x-tick-container">
            { Rendered_X_Axis } 
          </g>
          )
}

function Determine_Width_Accounting_for_Sidebar(): number
{
  let Current_Classname_of_Sidebar = Selector_for_ClassName_for_Width_of_Sidebar();

  if (Current_Classname_of_Sidebar == "collapsed")
  {
    return innerWidth;

  }
  else if (Current_Classname_of_Sidebar == "expanded")
  {
    return innerWidth - 150;
  }
}


export function Generate_X_Axis_Bar()
{
  let Upper_Bound_of_Range = Determine_Width_Accounting_for_Sidebar() * 0.85

  let [Array_of_Values] = useFetch_Array_of_Values("Month Year")
  // let testing = Array_of_Values.map(d => d)
  // console.log(testing)

  return scaleBand()
          .domain(Array_of_Values)
          .range([0, Upper_Bound_of_Range])
          .padding(0.05);

}

export function Create_X_Axis_Bar()
{
  
  let X_Axis_Generator = Generate_X_Axis_Bar();

  let Height_of_Grid_Line = innerHeight - 85;

  //Important Might have to have ".domain" instead of ".ticks" when using "scaleBand"
  let Rendered_X_Axis = 
  X_Axis_Generator
  .domain()
  .map(X_Tick_Value => 
  {
    console.log(X_Tick_Value)
    // let Month_and_Year_Date = timeFormat("%b-%Y")(X_Tick_Value);
    
    let Transforming_and_Translating = `translate(${X_Axis_Generator(X_Tick_Value)}, 0)`;
    let Key_Attribute_of_X_Tick = `${X_Tick_Value}-x-tick`;

    return (
            <g className="x-tick" key={ Key_Attribute_of_X_Tick } transform={ Transforming_and_Translating }>
              <line y2={ Height_of_Grid_Line } stroke={ "#4A4A4A" } strokeWidth={ "1" }/>
              <text style={ { textAnchor: 'middle' } } dy=".71em" y={ Height_of_Grid_Line }>{ X_Tick_Value }</text>
            </g>
            )
  })

  return (
          <g className="x-tick-container">
            { Rendered_X_Axis } 
          </g>
          )
}