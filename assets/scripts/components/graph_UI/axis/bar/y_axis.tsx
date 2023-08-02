import { Determine_How_Much_to_Subtract_from_Y_Parameter_of_Translate } from "./generate_y_axis";

export function Create_Y_Axis_Bar(properties: any)
{
    let { function_of_y_axis, type } = properties

    let Rendered_Y_Axis = 
        function_of_y_axis
        .ticks()
        .map((Y_Tick_Value: any) => 
        {
            let Y_Parameter_for_Translating = function_of_y_axis(Y_Tick_Value) - Determine_How_Much_to_Subtract_from_Y_Parameter_of_Translate(type);
            let Translate_Y_Group_Element = `translate(0,${Y_Parameter_for_Translating})`;
            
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


