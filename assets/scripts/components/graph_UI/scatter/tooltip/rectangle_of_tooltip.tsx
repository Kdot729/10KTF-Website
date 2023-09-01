import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { Text_in_Tooltip } from "./text_in_tooltip";
import { CSSProperties } from "react";
import { useGrid } from "../../../../custom_hooks/hover_effects";
import { Div_of_Hover_Info } from "./div_of_hover_info";
//Important This tooltip only works on scatter becasuse scatter has hash, seller, and buyer which means a bigger box than the other graphs tooltips
export function Rectangle_of_Tooltip() : JSX.Element
{    
    let [isToggle, { Display_Grid, Hide_Grid, setToggle }] = useGrid(false);
    let { X_Coordinate, Y_Coordinate, Data_Row } = Get_Tooltip_Info();

    let Amount_of_Keys = Object.keys(Data_Row).length;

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
                                        backgroundColor: "rgba(218, 230, 221, 1)",
                                        borderRadius: "15px",
                                        border: "1px solid red"  
                                    };

    let Div_in_Foreign_Object = Rectangle_Div(Div_Style);

    let Foreign_Object =    <foreignObject display={ "grid"} transform={ Translating_Rectangle_Element }
                                    width={ Width_of_Div } height={ Height_of_Div}>
                                        <div style={ Div_Style }>
                                            <Div_of_Hover_Info Width_of_Rest_of_Div={Width_of_Rest_of_Div} Individual_Row_Height={Individual_Row_Height}/>
                                        </div>
                                    {/* onMouseLeave={ Hide_Grid } */}
                                {/* { isToggle ? Div_in_Foreign_Object : null } */}
                                {/* { Div_in_Foreign_Object } */}
                            </foreignObject>;

    return Foreign_Object;
};

// export function Rectangle_of_Tooltip() : JSX.Element
// {    
//     let [isToggle, { Display_Grid, Hide_Grid, setToggle }] = useGrid(false);
//     let { X_Coordinate, Y_Coordinate, Data_Row } = Get_Tooltip_Info();

//     let Amount_of_Keys = Object.keys(Data_Row).length;

//     let Translating_Rectangle_Element = `translate(${X_Coordinate + 10}, ${Y_Coordinate - 80})`
    
//     let Individual_Row_Height = 30;

//     //Note boxSizing: "border-box" doesn't work on the foreginObject. Need to add 1 to account for the border 1px for the div
//     let Height_of_Div = (Amount_of_Keys * Individual_Row_Height) + 1;
//     let Width_of_Div = 600;

//     let Div_Style: CSSProperties =  {
//                                         display: "grid",
//                                         gridColumn: `1 / span 1`,
//                                         gridRow: `1 / span ${Amount_of_Keys}`,
//                                         gridTemplateRows: `repeat(${Amount_of_Keys}, ${Individual_Row_Height}px)`,
//                                         gridTemplateColumns: `repeat(1, ${Width_of_Div}px)`,
//                                         backgroundColor: "rgba(218, 230, 221, 1)",
//                                         borderRadius: "15px",
//                                         border: "1px solid red"  
//                                     };

//     let Div_in_Foreign_Object = Rectangle_Div(Div_Style);

//     let Foreign_Object =    <foreignObject display={ "grid"} transform={ Translating_Rectangle_Element }
//                                     width={ Width_of_Div } height={ Height_of_Div} onMouseLeave={ Hide_Grid }>
//                                 {/* { isToggle ? Div_in_Foreign_Object : null } */}
//                                 { Div_in_Foreign_Object }
//                             </foreignObject>;

//     return Foreign_Object;
// };

export function Rectangle_Div(Div_Style: CSSProperties)
{
    let [isToggle, { Display_Grid, Hide_Grid, setToggle }] = useGrid(true);

    let Div_in_Foreign_Object = <div style={ Div_Style }>
                                    <Text_in_Tooltip />
                                </div>;
                  
    return isToggle ? Div_in_Foreign_Object : null
}