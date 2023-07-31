import { scaleLinear, ScaleLinear } from "d3";
import { useFetch_Upper_Bound } from "../../../data/custom_hooks/custom_hook";

export function Generate_Y_Axis_Bar(properties: any): ScaleLinear<number, number, never>
{

    let Range_Number = Determine_Number_to_Minus_from_Range(properties.graph_info.Type);
    let [max] = useFetch_Upper_Bound(properties.graph_info.Y_Axis_Variable);
    let Y_Axis_Generator = scaleLinear()
            .domain([0, max])
            .range([Range_Number, 0])
            .nice();

    return Y_Axis_Generator

}

export function Create_Y_Axis_Bar(properties: any)
{

    let Y_Axis_Generator = Generate_Y_Axis_Bar(properties);

    let Rendered_Y_Axis = 
        Y_Axis_Generator
        .ticks()
        .map(Y_Tick_Value => 
        {
            let Transforming_and_Translating = `translate(0,${Y_Axis_Generator(Y_Tick_Value) - Determine_Number_to_Tranlate(properties.graph_info.Type)})`;
            
            let Key_Attribute_of_Y_Tick = `${Y_Tick_Value}-y-tick`;

            return (
                    <g className="y-tick" key={ Key_Attribute_of_Y_Tick } transform={ Transforming_and_Translating }>
                            <line x2={ innerWidth } stroke={ "#4A4A4A" } strokeWidth={ "1" }/>
                            <text style={ { textAnchor: 'end' } } x={-5} dy=".32em">{ Y_Tick_Value }</text>
                    </g>
                    )  
        })

    return(
            <g className="y-tick-container">
            { Rendered_Y_Axis }
            </g>
            )
}

function Determine_Number_to_Minus_from_Range(Type: string): number
{
    switch (Type)
    {
        case "transactions":
        return innerHeight - 125;
        case "volume":
        return innerHeight - 95;
    }
}

function Determine_Number_to_Tranlate(Type: string): number
{
    switch (Type)
    {
        case "transactions":
        return 5;
        case "volume":
        return 0;
    }
}


