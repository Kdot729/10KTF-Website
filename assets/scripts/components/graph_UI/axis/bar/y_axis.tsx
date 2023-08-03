import { Determine_Number_to_Subtract_from_Y_Parameter_of_Translate } from "./generate_y_axis";
import { Get_Graph_Context } from "../../../graph_route/bar/context";

export function Create_Y_Axis_for_Stacked_Bar(): JSX.Element
{
    let { Type, Function_of_Y_Axis }= Get_Graph_Context();

    let Rendered_Y_Axis = 
        Function_of_Y_Axis
        .ticks()
        .map((Y_Tick_Value: any) => 
        {
            let Y_Parameter_for_Translating = Function_of_Y_Axis(Y_Tick_Value) - Determine_Number_to_Subtract_from_Y_Parameter_of_Translate(Type);
            let Translate_Y_Group_Element = `translate(0,${Y_Parameter_for_Translating})`;
            
            let Key_Attribute_of_Y_Tick = `${Y_Tick_Value}-y-tick`;

            console.log(Y_Tick_Value)
            

            return (
                    <g className="y-tick" key={ Key_Attribute_of_Y_Tick } transform={ Translate_Y_Group_Element }>           
                        { Render_Whole_Numbers_for_Axis(Y_Tick_Value) }
                    </g>
                    )  
        })

    return(
            <g className="y-tick-container">
            { Rendered_Y_Axis }
            </g>
            )
};

//TODO Maybe create a function that will only render the axis if it's a whole number
function Render_Whole_Numbers_for_Axis(Y_Tick_Value: number): JSX.Element
{
    if ( Y_Tick_Value % 1 == 0)
        return (<>
                    <line x2={ innerWidth } stroke={ "#4A4A4A" } strokeWidth={ "1" }/>
                    <text style={ { textAnchor: 'end' } } x={-5} dy=".32em">{ Y_Tick_Value }</text>
                </>)
}