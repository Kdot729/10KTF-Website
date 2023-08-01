import { scaleLinear, ScaleLinear } from "d3";
import { useFetch_Upper_Bound } from "../../../data/custom_hooks/custom_hook";

export function Create_Y_Axis_Bar(properties: any)
{
    let {y_axis, translate} = properties

    let Rendered_Y_Axis = 
        y_axis
        .ticks()
        .map((Y_Tick_Value: any) => 
        {
            let Translate_Y_Group_Element = `translate(0,${y_axis(Y_Tick_Value) - translate})`;
            
            let Key_Attribute_of_Y_Tick = `${Y_Tick_Value}-y-tick`;

            return (
                    <g className="y-tick" key={ Key_Attribute_of_Y_Tick } transform={ Translate_Y_Group_Element }>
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


