import { scaleLinear } from "d3";

export function Generate_Y_Axis(Max_Value: any)
{
    let Y_Axis_Generator = scaleLinear()
            .domain([0, Max_Value])
            .range([innerHeight - 95, 0])
            .nice();

    return Y_Axis_Generator

}

export function Create_Y_Axis(props: any)
{
    console.log(props.max)
    let Y_Axis_Generator = Generate_Y_Axis(props.max);  

    let Rendered_Y_Axis = 
    Y_Axis_Generator
    .ticks()
    .map(Y_Tick_Value => 
    {

    let Transforming_and_Translating = `translate(0,${Y_Axis_Generator(Y_Tick_Value)})`
    let Key_Attribute_of_Y_Tick = `${Y_Tick_Value}-y-tick`;

    return (
            <g className="y-tick" key={ Key_Attribute_of_Y_Tick } transform={ Transforming_and_Translating }>
                <line x2={ innerWidth } stroke={ "#4A4A4A" } strokeWidth={ "1" }/>
                <text style={ { textAnchor: 'end' } } x={-5} dy=".32em">{ Y_Tick_Value }</text>
            </g>
            )  
    })

    return(<g className="y-tick-container">
            { Rendered_Y_Axis }
            </g>
        )
}