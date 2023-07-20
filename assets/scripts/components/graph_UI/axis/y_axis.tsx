import { scaleLinear, axisLeft } from "d3";

export function Generate_Y_Axis()
{
    let Y_Axis_Generator = scaleLinear()
            .domain([0, 20])
            .range([innerHeight - 95, 0]);

    return Y_Axis_Generator

}

export function Create_Y_Axis()
{
    let Y_Axis_Generater = Generate_Y_Axis();  

    
    return(<g className="y-tick-container">
            {
                Y_Axis_Generater.ticks()
                .map(tickValue => (
                    //TODO Fix the key
                    <g className="y-tick" key={`${tickValue}-y`} transform={`translate(0,${Y_Axis_Generater(tickValue)})`}>
                    <line x2={innerWidth} stroke={"#4A4A4A"} strokeWidth={"1"}/>
                    //TODO Fix the key
                    <text key={`${tickValue}-text`} style={{ textAnchor: 'end' }} x={-5} dy=".32em">{tickValue}</text>
                    </g>
                ))
            }
    </g>)


    // Group_Selection
    // .append('g')
    // .attr('class', "y-axis")
    // .attr("transform", `translate(0, 0)`)
    // .call(axisLeft(await Y_Axis_Generator as any))

}