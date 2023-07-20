import { scaleTime, axisBottom, timeFormat, tickFormat} from "d3";
import { Selector_for_ClassName_for_Width_of_Sidebar } from "../../redux/selector";
export function Generate_X_Axis()
{
  
  let Upper_Bound_of_Range = Determine_Width_Accounting_for_Sidebar() * 0.85

  return scaleTime()          
          .domain([new Date("2021-10-08T00:00"), new Date()])
                      
          .range([0, Upper_Bound_of_Range])

          //Important Nice function makes each grid box more symmetric. Might need to get rid of this and do the math, myself
          .nice();

}

function Formatting_Date_to_be_Month_and_Year(tickValue: any)
{
  return tickValue.toLocaleString('default', { month: 'short' , year: 'numeric'})
}

export function X_Axis()
{
  
  let X_Axis_Generater = Generate_X_Axis();

  let Grid_Line_Height = innerHeight - 85;


  //Important Might have to have ".domain" instead of ".ticks" when using "scaleBand"
  let Rendered_X_Axis = X_Axis_Generater
                        .ticks()
                        .map(tickValue => 
                        
                        {

                        //TODO Fix the key
                        return (<g className="x-tick" key={`${tickValue}-x`} transform={`translate(${X_Axis_Generater(tickValue)}, 0)`}>
                          <line y2={Grid_Line_Height} stroke={"#4A4A4A"} strokeWidth={"1"}/>
                          <text style={{ textAnchor: 'middle' }} dy=".71em" y={Grid_Line_Height}>{Formatting_Date_to_be_Month_and_Year(tickValue)}</text>
                        </g>)
                        }
                      
                      )

  return (<g className="x-tick-container">
            {Rendered_X_Axis} 
          </g>
          )
}


function Determine_Width_Accounting_for_Sidebar(): number
{
  let Current_Classname_of_Sidebar = Selector_for_ClassName_for_Width_of_Sidebar();

  //Note this is suppose to "counter" Get_Left_Position_for_SVG from "svg.tsx"
  //TODO Need to look at the graph size should change when clicking the expanded button
  if (Current_Classname_of_Sidebar == "collapsed")
  {
    return innerWidth;

  }
  else if (Current_Classname_of_Sidebar == "expanded")
  {

    return innerWidth - 150;
  }
}