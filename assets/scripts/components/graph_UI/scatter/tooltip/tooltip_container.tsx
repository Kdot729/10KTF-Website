import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { Hover_Info_Associated_with_Plot } from "./hover_info_associated_with_plot";
import { Transparent_Grid_with_Border_Radius } from "../../../../type_annotations/tooltip/tooltip";

//Important This tooltip only works on scatter becasuse scatter has hash, seller, and buyer which means a bigger box than the other graphs tooltips
export function Tooltip_Container(): JSX.Element
{    
    let { X_Coordinate, Y_Coordinate, Amount_of_Rows_for_Tooltip } = Get_Tooltip_Info();

    //Note Plus 5 to the "X_Coordinate" because the rectangle's width is 5
    let Translating_Rectangle_Element = `translate(${X_Coordinate + 5}, ${Y_Coordinate - 80})`
    
    let Individual_Row_Height = 30;

    //Note boxSizing: "border-box" doesn't work on the foreginObject. Need to add 1 to account for the border 1px for the div
    let Height_of_Foreign_Object = (Amount_of_Rows_for_Tooltip * Individual_Row_Height) + 1;

    let Width_of_Hover_Info = 600;

    return  (
            <foreignObject id="tooltip-foreign-object" display={ "grid"} transform={ Translating_Rectangle_Element }
                    width={ Width_of_Hover_Info  } height={ Height_of_Foreign_Object}>
                            <Hover_Info_Associated_with_Plot Width_of_Visible_Div_of_Tooltip={ Width_of_Hover_Info  } 
                                Individual_Row_Height={ Individual_Row_Height }/>
            </foreignObject>
            );
};
