import { scaleLinear, ScaleLinear } from "d3";
import { useFetch_Upper_Bound } from "../../../data/custom_hooks/custom_hook";

export function Generate_Y_Axis_Bar(index_dictionary: string): ScaleLinear<number, number, never>
{

    let [max] = useFetch_Upper_Bound("Total Transactions");
    let Y_Axis_Generator = scaleLinear()
            .domain([0, max])
            .range([innerHeight - 125, 0])
            .nice();

    return Y_Axis_Generator

}

export function Create_Y_Axis_Bar(properties: any)
{
    let Y_Axis_Generator = Generate_Y_Axis_Bar(properties.index_dictionary);

    let Rendered_Y_Axis = 
        Y_Axis_Generator
        .ticks()
        .map(Y_Tick_Value => 
        {
            let Transforming_and_Translating = `translate(0,${Y_Axis_Generator(Y_Tick_Value) - 5})`;
            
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


// export function Generate_Y_Axis_Bar()
// {

//     let [max] = useFetch_Upper_Bound("Total Month Sum");
//     let Y_Axis_Generator = scaleLinear()
//             .domain([0, max])
//             .range([innerHeight - 95, 0])
//             .nice();

//     return Y_Axis_Generator

// }

// export function Create_Y_Axis_Bar()
// {
//     let Y_Axis_Generator = Generate_Y_Axis_Bar();

//     let Rendered_Y_Axis = 
//         Y_Axis_Generator
//         .ticks()
//         .map(Y_Tick_Value => 
//         {
//             let Transforming_and_Translating = `translate(0,${Y_Axis_Generator(Y_Tick_Value)})`
//             let Key_Attribute_of_Y_Tick = `${Y_Tick_Value}-y-tick`;

//             return (
//                     <g className="y-tick" key={ Key_Attribute_of_Y_Tick } transform={ Transforming_and_Translating }>
//                             <line x2={ innerWidth } stroke={ "#4A4A4A" } strokeWidth={ "1" }/>
//                             <text style={ { textAnchor: 'end' } } x={-5} dy=".32em">{ Y_Tick_Value }</text>
//                     </g>
//                     )  
//         })

//     return(
//             <g className="y-tick-container">
//             { Rendered_Y_Axis }
//             </g>
//             )
// }


