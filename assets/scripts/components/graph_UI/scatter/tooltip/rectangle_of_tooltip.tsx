import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { Text_in_Tooltip } from "./text_in_tooltip";
import { CSSProperties } from "react";
//Important This tooltip only works on scatter becasuse scatter has hash, seller, and buyer which means a bigger box than the other graphs tooltips
export function Rectangle_of_Tooltip() : JSX.Element
{    
    let { X_Coordinate, Y_Coordinate, Data_Row } = Get_Tooltip_Info();

    let Amount_of_Keys = Object.keys(Data_Row).length;

    let Translating_Rectangle_Element = `translate(${X_Coordinate + 10}, ${Y_Coordinate - 80})`
    
    let Individual_Row_Height = 30;

    //Note? Add 2 because there's a border of 1px. Which is in total 2px more. I think
    let Height_of_Div = (Amount_of_Keys * Individual_Row_Height);
    let Width_of_Div = 600;

    let Div_Style: CSSProperties = {
                        display: "grid",
                        gridColumn: `1 / span 1`,
                        gridRow: `1 / span ${Amount_of_Keys}`,
                        gridTemplateRows: `repeat(${Amount_of_Keys}, ${Individual_Row_Height}px)`,
                        gridTemplateColumns: `repeat(1, ${Width_of_Div}px)`,
                        backgroundColor: "rgba(218, 230, 221, 1)",
                        borderRadius: "15px",
                        border: "1px solid red",
                        boxSizing: "border-box"
                        
                    };

    let Div_in_Foreign_Object = <div style={ Div_Style }>
                                    <Text_in_Tooltip />
                                </div>;

    let Foreign_Object_Style: CSSProperties = {display: "grid",
                                                boxSizing: "border-box"
                                                }
    let Foreign_Object =    <foreignObject style={ Foreign_Object_Style  } transform={ Translating_Rectangle_Element }
                                    width={ Width_of_Div } height={ Height_of_Div}>
                                { Div_in_Foreign_Object }
                            </foreignObject>;

    return Foreign_Object;
};