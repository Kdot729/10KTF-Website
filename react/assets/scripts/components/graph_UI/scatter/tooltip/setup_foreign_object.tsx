import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { Foreign_Object } from "../../superclass/foreign_object";
import { Tooltip_Container } from "./tooltip_container";

//Important This tooltip only works on scatter becasuse scatter has hash, seller, and buyer which means a bigger box than the other graphs tooltips
export function Setup_Foreign_Object(): JSX.Element
{    
    let { X_Coordinate, Y_Coordinate, Amount_of_Rows_for_Tooltip, Type } = Get_Tooltip_Info();

    //Note Plus 5 to the "X_Coordinate" because the rectangle's width is 5
    let Translating_Rectangle_Element = `translate(${X_Coordinate + 5}, ${Y_Coordinate - 80})`;

    let Individual_Row_Height = 30;

    //Note boxSizing: "border-box" doesn't work on the foreginObject
    let Height_of_Foreign_Object = (Amount_of_Rows_for_Tooltip * Individual_Row_Height);

    let Width_of_Hover_Info = 270;

    return  (
            <Foreign_Object Translating_Rectangle_Element={Translating_Rectangle_Element} 
                Width_of_Hover_Info={Width_of_Hover_Info}  Height_of_Foreign_Object={Height_of_Foreign_Object} 
                Type={Type} />
            );
};
