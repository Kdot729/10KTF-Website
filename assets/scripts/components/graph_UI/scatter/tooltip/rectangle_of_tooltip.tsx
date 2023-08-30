import { Get_Tooltip_Info } from "../../../../custom_hooks/tooltip_context";
import { Text_in_Tooltip } from "./text_in_tooltip";
//Important This tooltip only works on scatter becasuse scatter has hash, seller, and buyer which means a bigger box than the other graphs tooltips
// export function Rectangle_of_Tooltip() 
// {    
//     let { X_Coordinate, Y_Coordinate, Data_Row } = Get_Tooltip_Info();

//     let Amount_of_Keys = Object.keys(Data_Row).length;

//     let Translating_Rectangle_Element = `translate(${X_Coordinate + 10}, ${Y_Coordinate - 50})`
    
//     let Height_of_Rectangle = Amount_of_Keys * 25;

//     let Rectangle_Tooltip = <rect transform={ Translating_Rectangle_Element } opacity={ 0.4 }
//                                     width={ 600 } height={ Height_of_Rectangle} />;

//     return Rectangle_Tooltip;
// };

export function Rectangle_of_Tooltip() 
{    
    let { X_Coordinate, Y_Coordinate, Data_Row } = Get_Tooltip_Info();

    let Amount_of_Keys = Object.keys(Data_Row).length;

    let Translating_Rectangle_Element = `translate(${X_Coordinate + 10}, ${Y_Coordinate - 80})`
    
    let Individual_Row_Height = 30;
    let Height_of_Div = Amount_of_Keys * Individual_Row_Height;
    let Width_of_Div = 600;

    let Div_Style = {
                        display: "grid",
                        gridColumn: `1 / span 1`,
                        gridRow: `1 / span ${Amount_of_Keys}`,
                        gridTemplateRows: `repeat(${Amount_of_Keys}, ${Individual_Row_Height}px)`,
                        gridTemplateColumns: `repeat(1, ${Width_of_Div}px)`,
                        backgroundColor: "rgba(218, 230, 221, 1)",
                        
                    };

    let Div_in_Foreign_Object = <div style={ Div_Style }>
                                    <Text_in_Tooltip />
                                </div>;

    let Foreign_Object =    <foreignObject transform={ Translating_Rectangle_Element }
                                    width={ Width_of_Div } height={ Height_of_Div}>
                                { Div_in_Foreign_Object }
                            </foreignObject>;

    return Foreign_Object;
};