import { scaleLinear } from "d3";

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

    
    let Rendered_Y_Axis = 
    Y_Axis_Generater
    .ticks()
    .map(tickValue => 
    {

    let Transforming_and_Translating = `translate(0,${Y_Axis_Generater(tickValue)})`
    
    //TODO Fix the key      
    return (
            <g className="y-tick" key={`${tickValue}-y-tick`} transform={Transforming_and_Translating}>
                <line x2={innerWidth} stroke={"#4A4A4A"} strokeWidth={"1"}/>
                //TODO Fix the key
                <text key={`${tickValue}-text`} style={{ textAnchor: 'end' }} x={-5} dy=".32em">{tickValue}</text>
            </g>
            )  
    })

    return(<g className="y-tick-container">
            { Rendered_Y_Axis }
            </g>
        )
}