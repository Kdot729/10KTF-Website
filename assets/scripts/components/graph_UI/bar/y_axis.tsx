import { Determine_Number_to_Subtract_from_Y_Parameter_of_Translate } from "./generate_y_axis";
import { Get_Graph_Context } from "../../../custom_hooks/graph_context";

export function Create_Y_Axis_for_Stacked_Bar(): JSX.Element
{
    let { Type, Function_of_Y_Axis } = Get_Graph_Context();

    // y = mx + b
    console.log(innerHeight)
    //Note y = -2.47x + 865.5168 when innerHeight is 960 (zoom level 150%), max range is 123.5056
    //Note y = -3.84x + 1344 when innerHeight is 1441 (zoom level 100%), max range is 192
    //Note y = -7.91112x + 2779.392 when innerHeight is 2881 (zoom level 50%), max range is 397.056
    //Note The equation will differentiate when the innerHeights changes
    console.log(`350: ${Function_of_Y_Axis(350)}`)
    console.log(`200: ${Function_of_Y_Axis(200)}`)
    let Rendered_Y_Axis = 
        Function_of_Y_Axis

        .domain()
        .map((Y_Tick_Value: any) => 
        {

            let Y_Parameter_for_Translating = Function_of_Y_Axis(Y_Tick_Value) || 0;
            let Translate_Y_Group_Element = `translate(0,${Y_Parameter_for_Translating})`;
            
            let Y_Axis_with_Whole_Numbers = <g className="y-tick" key={ Y_Tick_Value } 
                                                    transform={ Translate_Y_Group_Element }>  
                                                <line x2={ innerWidth } stroke={ "#4A4A4A" } strokeWidth={ "1" }/>
                                                <text style={ { textAnchor: 'end' } } 
                                                    x={-5} dy=".32em">{ Y_Tick_Value }</text>         
                                            </g>;
                                            
            return Y_Axis_with_Whole_Numbers
                    
                    
        });

    return(
            //Delete? ID for g doesn't have any CSS affecting it. It's just useful to help identify the element when testing
            <g id="y-tick-container">
            { Rendered_Y_Axis }
            </g>
            );
};
