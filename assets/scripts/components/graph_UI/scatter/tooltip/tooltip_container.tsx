import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { CSSProperties } from "react";
import { Hover_Info_Associated_with_Plot } from "./hover_info_associated_with_plot";

//Important This tooltip only works on scatter becasuse scatter has hash, seller, and buyer which means a bigger box than the other graphs tooltips
export function Tooltip_Container() : JSX.Element
{    
    let { X_Coordinate, Y_Coordinate, Dataset_of_Scatter } = Get_Tooltip_Info();

    let Amount_of_Keys = Object.keys(Dataset_of_Scatter).length;

    let Translating_Rectangle_Element = `translate(${X_Coordinate}, ${Y_Coordinate - 80})`
    
    let Individual_Row_Height = 30;

    //Note boxSizing: "border-box" doesn't work on the foreginObject. Need to add 1 to account for the border 1px for the div
    let Height_of_Div = (Amount_of_Keys * Individual_Row_Height) + 1;

    //Note Plus 10 because radius of scatter is 5. Diameter is therefore, 10. Adding 10 more for extra room
    //Note "Plot" will have is own column with the width of 10px
    let Plot_Column = 20;
    let Width_of_Div = 600 + Plot_Column;
    let Width_of_Rest_of_Div = 600;

    let Div_Style: CSSProperties =  {
                                        display: "grid",
                                        gridColumn: `1 / span 2`,
                                        gridRow: `1 / span ${Amount_of_Keys}`,
                                        gridTemplateRows: `repeat(${Amount_of_Keys}, ${Individual_Row_Height}px)`,
                                        gridTemplateColumns: `${Plot_Column}px ${Width_of_Rest_of_Div}px`,
                                        borderRadius: "15px",
                                        // backgroundColor: "transparent"
                                        backgroundColor: "red"
                                    };

    let Foreign_Object =    <foreignObject id="tooltip-foreign-object" display={ "grid"} transform={ Translating_Rectangle_Element }
                                    width={ Width_of_Div } height={ Height_of_Div}>
                                        <div id="tooltip-whole-div" style={ Div_Style }>
                                            <Hover_Info_Associated_with_Plot Width_of_Rest_of_Div={Width_of_Rest_of_Div} Individual_Row_Height={Individual_Row_Height}/>
                                        </div>
                            </foreignObject>;

    return Foreign_Object;
};
