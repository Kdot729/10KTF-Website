import { Get_Tooltip_Info } from "../../../custom_hooks/tooltip_context";
import { Translate_Alias } from "../../../type_aliases/graph/categories";
import { Scatter_Tooltip_Container } from "../scatter/tooltip/tooltip_container";
import { Bar_Tooltip_Container } from "./tooltip/tooltip_container";

//TODO Need to implement Setup_Foreign_Object in stacked_rectangles.tsx and rectangles.tsx
//Important This tooltip only works on scatter becasuse scatter has hash, seller, and buyer which means a bigger box than the other graphs tooltips
export function Setup_Foreign_Object(): JSX.Element
{    
    let { X_Coordinate, Y_Coordinate, Width, Graph_Classification } = Get_Tooltip_Info() as any;

    var Translate_X_Coordinate;
    var Translate_Y_Coordinate;
    var Individual_Row_Height;
    var Width_of_Hover_Info;
    var Rows_in_Tooltip;
    switch (Graph_Classification)
    {
        //Note Plus 5 to the "X_Coordinate" because the rectangle's width is 5
        //Note boxSizing: "border-box" doesn't work on the foreginObject
        case "basic":
            Translate_X_Coordinate = X_Coordinate + 5;
            Translate_Y_Coordinate = Y_Coordinate - 80;
            Individual_Row_Height = 30;
            Width_of_Hover_Info = 270;
            Rows_in_Tooltip = 5;
            break;
        default:
            Translate_X_Coordinate = X_Coordinate + Width + 5;
            Translate_Y_Coordinate = Y_Coordinate - 30;
            Individual_Row_Height = 25;
            Width_of_Hover_Info = 75;
            Rows_in_Tooltip = 3;
            break;

    };

    let Height_of_Foreign_Object = Rows_in_Tooltip * Individual_Row_Height;
    let CSS_of_Foregin_Object = { overflow: "visible" };

    //TODO The tooltip doen't work for the rightmost bar because it's off screen
    let Translating_Rectangle_Element: Translate_Alias = `translate(${Translate_X_Coordinate}, ${Translate_Y_Coordinate})`;

    return  (
            <foreignObject id="tooltip-foreign-object" display={ "grid"} transform={Translating_Rectangle_Element}
                    width={Width_of_Hover_Info } height={Height_of_Foreign_Object} style={CSS_of_Foregin_Object}>
                            {/*TODO Need to fix Scatter_Tooltip_Container. It has a g tag unlike Bar_Tooltip_Container which is causing the problem */}
                            {/* {Graph_Classification == "basic" ? <Scatter_Tooltip_Container /> : <Bar_Tooltip_Container />} */}
            </foreignObject>
            );
};