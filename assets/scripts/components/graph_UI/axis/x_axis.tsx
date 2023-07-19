import { scaleTime, axisBottom, timeFormat, tickFormat} from "d3";
// .tickFormat(d3.timeFormat('%b-%y'));
export function Generate_X_Axis()
{
    return scaleTime()          
            .domain([new Date("2021-10-08T00:00"), new Date()])
                        
            //! Times 0.95 to fit as many dates as possible. Hardcoded it
            .range([0, innerWidth * 0.95]);

}
function Formatting_Date(tickValue: any)
{
  return tickValue.toISOString().split('T')[0];
}
export function X_Axis()
{


    let X_Axis_Generater = Generate_X_Axis();

    let range = X_Axis_Generater.range()
    // X_Axis_Generater.ticks()
    //                         .map(tickValue => 
    //                         (
    //                         <g className="tick" key={`${tickValue}`} transform={`translate(${X_Axis_Generater(tickValue)},0)`}>
    //                           <line y2={innerHeight} />
    //                           <text style={{ textAnchor: 'middle' }} dy=".71em" y={innerHeight}></text>
    //                         </g>
    //                         ))
    console.log(innerHeight)
    // console.table(Testing)
    return (<>

          {/* <path d={["M", range[0], 0, "L", range[1], 0].join(" ")} fill="none" stroke="blue" /> */}

       {
        X_Axis_Generater.ticks()
        .map(tickValue => 
        (
 
        <g className="tick" key={`${tickValue}`} transform={`translate(${X_Axis_Generater(tickValue) - 50}, 0)`}>
          <line y2={innerHeight - 85} stroke={"#4A4A4A"} strokeWidth={"1"}/>
          <text style={{ textAnchor: 'middle' }} dy=".71em" y={innerHeight - 85}>{Formatting_Date(tickValue)}</text>
          {/* {tickFormat(tickValue)} */}
        </g>
        ))
      } 
      </>
    )

    
    // Group_Selection
    // .append('g')
    // .attr('class', "x-axis")
    // //Note Position x-axis at the bottom of the graph
    // .attr("transform", `translate(0, ${Height - 95})`)
    // .call(axisBottom(X_Axis_Generator as any).tickFormat(timeFormat('%b-%Y')))

}

