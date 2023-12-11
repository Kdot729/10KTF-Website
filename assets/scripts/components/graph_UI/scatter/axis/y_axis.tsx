import { scaleLinear, ScaleLinear } from "d3";
import { useFetch_Upper_Bound } from "../../../../custom_hooks/custom_hook";

export function Generate_Y_Axis(): ScaleLinear<number, number, never>
{
    let [max] = useFetch_Upper_Bound("ETH");
    let Y_Axis_Generator = scaleLinear()
            .domain([0, max])
            .range([innerHeight - 95, 0])
            .nice();

    return Y_Axis_Generator;
};

export function Create_Y_Axis(): JSX.Element
{
    let Y_Axis_Generator = Generate_Y_Axis();

    let Rendered_Y_Axis = 
        Y_Axis_Generator
        .domain()
        .map(Y_Tick_Value => 
        {
            let Transforming_and_Translating = `translate(0,${Y_Axis_Generator(Y_Tick_Value)})`;
            let Key_Attribute_of_Y_Tick = `${Y_Tick_Value}-y-tick`;

            return (
                    <g className="y-tick" key={ Key_Attribute_of_Y_Tick } transform={ Transforming_and_Translating }>
                            <line x1={ -5 } x2={ innerWidth } stroke={ "#4A4A4A" } strokeWidth={ "1" }/>
                            <text style={ { textAnchor: 'end' } } x={-5} dy=".32em">{ Y_Tick_Value }</text>
                    </g>
                    );
        });

    return(
            //Delete? ID for g doesn't have any CSS affecting it. It's just useful to help identify the element when testing
            <g id="y-tick-container">
            { Rendered_Y_Axis }
            </g>
            );
};