import { scaleTime, axisBottom, timeFormat, tickFormat} from "d3";
import { Selector_for_ClassName_for_Width_of_Sidebar } from "../../redux/selector";
export function Generate_X_Axis()
{
  
  let Second_Parameter_of_Range = Change_Range();
  return scaleTime()          
          .domain([new Date("2021-10-08T00:00"), new Date()])
                      
          //! Times 0.95 to fit as many dates as possible. Hardcoded it
          .range([0, innerWidth * 0.95])

          //Important Nice function makes each grid box more symmetric. Might need to get rid of this and do the math, myself
          //Important Nice function doesn't make the grid box symmetric when the arrow button is hit
          .nice();

}

function Formatting_Date(tickValue: any)
{
  console.log(tickValue.toLocaleString('default', { month: 'short' , year: '2-digit'}))
  // let Year_of_Tick_Value = tickValue.getFullYear();
  // let Month_of_Tick_Value = tickValue.getMonth();

  // console.log(Year_of_Tick_Value, Month_of_Tick_Value)
  // return tickValue.toISOString().split('T')[0];
  return tickValue.toLocaleString('default', { month: 'short' , year: '2-digit'})
}

export function X_Axis()
{
  
  let X_Axis_Generater = Generate_X_Axis();

  let Height = innerHeight - 85;

  let Testing = Testing_Function()

  return (<g className="x-tick-container">
            {
              X_Axis_Generater.ticks()
                  .map(tickValue => 
                  (
                  //TODO Fix the key
                  <g className="x-tick" key={`${tickValue}-x`} transform={`translate(${X_Axis_Generater(tickValue)}, 0)`}>
                    <line y2={Height} stroke={"#4A4A4A"} strokeWidth={"1"}/>
                    <text style={{ textAnchor: 'middle' }} dy=".71em" y={Height}>{Formatting_Date(tickValue)}</text>
                  </g>
                  ))
            } 
          </g>
          )
}

function Testing_Function(): number
{
  let Width_of_Grid = Selector_for_ClassName_for_Width_of_Sidebar();

  //Note this is suppose to "counter" Get_Left_Position_for_SVG from "svg.tsx"
  //TODO Need to look at the graph size should change when clicking the expanded button
  if (Width_of_Grid == "collapsed")
  {
    return 200;
  }
  else if (Width_of_Grid == "expanded")
  {
    console.log("in expanded")
    return -10;
  }
}

function Change_Range(): number
{
  let Width_of_Grid = Selector_for_ClassName_for_Width_of_Sidebar();

  //Note this is suppose to "counter" Get_Left_Position_for_SVG from "svg.tsx"
  //TODO Need to look at the graph size should change when clicking the expanded button
  if (Width_of_Grid == "collapsed")
  {
    return 0.95;

  }
  else if (Width_of_Grid == "expanded")
  {
    console.log("in expanded")
    return 0.80;
  }
}