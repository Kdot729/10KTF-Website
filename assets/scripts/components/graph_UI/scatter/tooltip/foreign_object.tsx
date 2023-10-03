import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { Tooltip_Container } from "./tooltip_container";

//Important This tooltip only works on scatter becasuse scatter has hash, seller, and buyer which means a bigger box than the other graphs tooltips
export function Foreign_Object(): JSX.Element
{    
    let { X_Coordinate, Y_Coordinate, Amount_of_Rows_for_Tooltip } = Get_Tooltip_Info();

    //Note Plus 5 to the "X_Coordinate" because the rectangle's width is 5
    let Translating_Rectangle_Element = `translate(${X_Coordinate + 5}, ${Y_Coordinate - 80})`;

    let Individual_Row_Height = 30;

    //Note boxSizing: "border-box" doesn't work on the foreginObject
    //Note Need add 17. 5 rows times 3. Then plus 2 for the border
    //TODO Not sure if the math adds up. Need to recaculate
    let Height_of_Foreign_Object = (Amount_of_Rows_for_Tooltip * Individual_Row_Height) + 17;

    let Width_of_Hover_Info = 270;

    let CSS_of_Foregin_Object = { overflow: "visible" }
    return  (
            <foreignObject id="tooltip-foreign-object" display={ "grid"} transform={ Translating_Rectangle_Element }
                    width={ Width_of_Hover_Info  } height={ Height_of_Foreign_Object} style={CSS_of_Foregin_Object}>
                            <Tooltip_Container />
                            {/* <Div_of_Each_Hover_Info_Text /> */}
            </foreignObject>
            );
};
