import { Determine_Number_to_Subtract_from_Y_Parameter_of_Translate } from "./generate_y_axis";
import { Get_Graph_Context } from "../../../custom_hooks/graph_context";

export function Create_Y_Axis_for_Stacked_Bar(): JSX.Element
{
    let { Type, Function_of_Y_Axis } = Get_Graph_Context();
    // console.log("🚀 ~ file: y_axis.tsx:7 ~ Function_of_Y_Axis Domain:", Function_of_Y_Axis.domain());
    // console.log("🚀 ~ file: y_axis.tsx:7 ~ Function_of_Y_Axis Ticks:", Function_of_Y_Axis.ticks());

    let Rendered_Y_Axis = 
        Function_of_Y_Axis

        //Note Use "ticks()" because we're using "nice()" for the y axis
        .ticks()
        .map((Y_Tick_Value: any) => 
        {
            console.log("Function",Y_Tick_Value ,Function_of_Y_Axis(Y_Tick_Value))
            //TODO Need to fix Y_Parameter_for_Translating & Translate_Y_Group_Element which is causing the bad rendering
            let Y_Parameter_for_Translating = (Function_of_Y_Axis(Y_Tick_Value) - Determine_Number_to_Subtract_from_Y_Parameter_of_Translate(Type)) || 0;
            let Translate_Y_Group_Element = `translate(0,${Y_Parameter_for_Translating})`;
            
            let Key_Attribute_of_Y_Tick = `${Y_Tick_Value}-y-tick`;

            let Y_Axis_with_Whole_Numbers = <g className="y-tick" key={ Key_Attribute_of_Y_Tick } transform={ Translate_Y_Group_Element }>  
                                                <line x2={ innerWidth } stroke={ "#4A4A4A" } strokeWidth={ "1" }/>
                                                <text style={ { textAnchor: 'end' } } x={-5} dy=".32em">{ Y_Tick_Value }</text>         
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
