// import { Rectangle_of_Tooltip } from "./tooltip/rectangle_of_tooltip";
import { Text_in_Tooltip } from "./tooltip/text_in_tooltip";
import { useGrid } from "../../../custom_hooks/hover_effects";
import { Get_Tooltip_Info } from "../../../custom_hooks/tooltip_context";
import { CSSProperties } from "react";

export function Plot_Coordinates()
{
    let [isToggle, { Display_Grid, Hide_Grid, setToggle }] = useGrid(false);

    let { X_Coordinate, Y_Coordinate, Data_Row } = Get_Tooltip_Info();

    let Amount_of_Keys = Object.keys(Data_Row).length;

    let Translating_Rectangle_Element = `translate(${X_Coordinate}, ${Y_Coordinate - 80})`
    
    let Individual_Row_Height = 30;

    //Note boxSizing: "border-box" doesn't work on the foreginObject. Need to add 1 to account for the border 1px for the div
    let Height_of_Div = (Amount_of_Keys * Individual_Row_Height) + 1;
    let Width_of_Div = 600;

    let Div_Style: CSSProperties =  {
                                        display: "grid",
                                        gridColumn: `1 / span 1`,
                                        gridRow: `1 / span ${Amount_of_Keys}`,
                                        gridTemplateRows: `repeat(${Amount_of_Keys}, ${Individual_Row_Height}px)`,
                                        gridTemplateColumns: `repeat(1, ${Width_of_Div}px)`,
                                        backgroundColor: "rgba(218, 230, 221, 1)",
                                        borderRadius: "15px",
                                        border: "1px solid red"  
                                    };

    let Div_in_Foreign_Object = Rectangle_Div(Div_Style);

    let Foreign_Object =    <foreignObject display={ "grid"} transform={ Translating_Rectangle_Element }
                                    width={ Width_of_Div } height={ Height_of_Div}>
                                {/* { isToggle ? Div_in_Foreign_Object : null } */}
                                { Div_in_Foreign_Object }
                            </foreignObject>;

    return  (   
                <g  onMouseLeave={ Hide_Grid }>
                    <circle className="mark" cx={ X_Coordinate } cy={ Y_Coordinate } r={ 5 }
                        onMouseEnter={ Display_Grid }/>
                        { isToggle ? Foreign_Object : null}
                        {/* {Foreign_Object} */}
                        {/* <Rectangle_of_Tooltip /> */}
                    {/* { isToggle ? <Rectangle_of_Tooltip /> : null } */}
                </g>
            );  
}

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
                                    {/* <Text_in_Tooltip /> */}
                                </div>;
                  
    return Div_in_Foreign_Object
}