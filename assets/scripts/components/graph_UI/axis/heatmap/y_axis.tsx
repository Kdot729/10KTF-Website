import { scaleBand, ScaleBand } from "d3";
import { useFetch_Array_of_Values } from "../../../data/custom_hooks/custom_hook";

export function Generate_Y_Axis_for_Heatmap(): ScaleBand<string>
{

    let [Array_of_Values] = useFetch_Array_of_Values("Name of Day");

    //TODO Limit the amount of heatmap mess for testing. Delete later
    // Array_of_Values = Array_of_Values.slice(0, 20);
    let Y_Axis_Generator = scaleBand()
            .domain(Array_of_Values)
            .range([innerHeight - 95, 0]);

    return Y_Axis_Generator

}

export function Create_Y_Axis_for_Heatmap(): JSX.Element
{
    let Y_Axis_Generator = Generate_Y_Axis_for_Heatmap();

    let Rendered_Y_Axis = 
        Y_Axis_Generator
        .domain()
        .map((Y_Tick_Value: string) => 
        {
            let Transforming_and_Translating = `translate(0, ${Y_Axis_Generator(Y_Tick_Value)})`
            let Key_Attribute_of_Y_Tick = `${Y_Tick_Value}-y-tick`;

            let Text_Transforming_and_Translating = `translate(0, ${Y_Axis_Generator.bandwidth() / 2})`
            return (
                    <g className="y-tick" key={ Key_Attribute_of_Y_Tick } transform={ Transforming_and_Translating }>
                            <line x2={ innerWidth } stroke={ "#000000" } strokeWidth={ "1" }/>
                            <text style={ { textAnchor: 'end' } } transform={ Text_Transforming_and_Translating } x={-5} dy=".32em">{ Y_Tick_Value }</text>
                    </g>
                    )  
        })

    return(
            <g className="y-tick-container">
            { Rendered_Y_Axis }
            </g>
            )
}