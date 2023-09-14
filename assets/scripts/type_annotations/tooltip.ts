import { Display_is_Flex, Grid_with_Background_Color_and_Border_Radius_and_No_Template_Columns } from "./sidebar/grid_css";
import { Two_Columns_in_Pixels, Specify_Vector_and_Amount_Spanning } from "./sidebar/grid_css";
import { Using_Pixels } from "./css";
import { Grid_Templates_Rows_and_Columns } from "./sidebar/grid_css";
import { CSSProperties } from "react";
import { Hex_or_RGB } from "./color";
import { Background_Color } from "./css";
export interface CSS_of_Tooltip_Container extends Grid_with_Background_Color_and_Border_Radius_and_No_Template_Columns
{
    gridTemplateColumns: Two_Columns_in_Pixels;
    borderRadius: Using_Pixels;
    backgroundColor: "transparent";
};

type All_Annotations_for_CSS_of_Hover_Info = Grid_Templates_Rows_and_Columns & Pick<CSSProperties, "borderRadius" | "border">
export interface CSS_of_Hover_Info extends All_Annotations_for_CSS_of_Hover_Info
{
    gridTemplateColumns: Using_Pixels;
    gridTemplateRows: `repeat(${number}, ${Using_Pixels})`;
    borderRadius: Using_Pixels;
    border: `${Using_Pixels} solid ${Hex_or_RGB}`;

};

type Picking_CSS_Properties_for_Div_of_Each_Hover_Info_Text = Pick<CSSProperties, "display" | "gridAutoRows" | "gridColumn" | "gridTemplateColumns">;

//TODO Need to fix CSS_of_Div_of_Each_Hover_Info_Text. This is such a weird interface. Maybe in the component created a new to handle the columns. Then combine all the dictionaires at the end
export interface CSS_of_Div_of_Each_Hover_Info_Text extends Picking_CSS_Properties_for_Div_of_Each_Hover_Info_Text
{
    display: "grid";
    gridAutoRows: Specify_Vector_and_Amount_Spanning;
    gridColumn?: Specify_Vector_and_Amount_Spanning;
};

export type CSS_of_Columns_of_Hover_Info =  Pick<CSSProperties, | "gridColumn" | "gridTemplateColumns">
                                            & 
                                            { 
                                            gridColumn: Specify_Vector_and_Amount_Spanning,
                                            gridTemplateColumns:    `${number}px repeat(${number}, ${number}px)` | 
                                                                    `${number}px ${number}px` | 
                                                                    `${number}px`
                                            };

export type All_CSS_CSS_of_Columns_of_Hover_Info = Background_Color & CSS_of_Div_of_Each_Hover_Info_Text & CSS_of_Columns_of_Hover_Info;

export type Sizing =    Pick<CSSProperties, "height" | "width">
                        & { height: "30px", width: "30px"};

export type Picked_Types_for_Span = Pick<CSSProperties, | "color" | "display"
                                    | "alignItems" | "marginLeft"
                                    | "marginTop" | "textDecoration" |
                                    "gridColumn" | "gridAutoRows">
                                    & 
                                    { 
                                        color: Hex_or_RGB,
                                        display: Display_is_Flex
                                        alignItems: "center",
                                        marginLeft: Using_Pixels,
                                        marginTop: Using_Pixels,
                                        textDecoration: "none",
                                        gridColumn: Specify_Vector_and_Amount_Spanning,
                                        gridAutoRows: Specify_Vector_and_Amount_Spanning

                                    };