import { Get_Tooltip_Info } from "../../../custom_hooks/tooltip_context";
import { Tooltip_Container } from "./tooltip/tooltip_container";

//Important This tooltip only works on scatter becasuse scatter has hash, seller, and buyer which means a bigger box than the other graphs tooltips
export function Setup_Foreign_Object(): JSX.Element
{    
    let { X_Coordinate, Y_Coordinate, Width } = Get_Tooltip_Info() as any;

    //TODO The tooltip doen't work for the rightmost bar because it's off screen
    //Note Plus 5 to the "X_Coordinate" because the rectangle's width is 5
    let Translating_Rectangle_Element = `translate(${X_Coordinate + Width + 5}, ${Y_Coordinate - 30})`;

    let Individual_Row_Height = 25;

    //Note boxSizing: "border-box" doesn't work on the foreginObject
    let Height_of_Foreign_Object = (3 * Individual_Row_Height);

    let Width_of_Hover_Info = 75;

    let CSS_of_Foregin_Object = { overflow: "visible" }
    return  (
            <foreignObject id="tooltip-foreign-object" display={ "grid"} transform={ Translating_Rectangle_Element }
                    width={ Width_of_Hover_Info  } height={ Height_of_Foreign_Object} style={CSS_of_Foregin_Object}>
                            <Tooltip_Container />
            </foreignObject>
            );
};