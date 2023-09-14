import { Display_is_Flex, Display_is_Grid, Grid_with_Background_Color_and_Border_Radius_and_No_Template_Columns } from "./sidebar/grid_css";
import { Two_Columns_in_Pixels, Specify_Vector_and_Amount_Spanning } from "./sidebar/grid_css";
import { Using_Pixels } from "./css";
import { Template_Row_and_Column } from "./sidebar/grid_css";
import { CSSProperties } from "react";
import { Hex_or_RGB } from "./color";
import { Background_Color, Background_is_Transparent } from "./css";

export type CSS_of_Tooltip_Container =  Grid_with_Background_Color_and_Border_Radius_and_No_Template_Columns &
                                        Background_is_Transparent & 
                                        {
                                            gridTemplateColumns: Two_Columns_in_Pixels;
                                        };

type Grid_Vector_Templates_with_Border = Template_Row_and_Column & Pick<CSSProperties, "borderRadius" | "border">
export interface CSS_of_Hover_Info extends Grid_Vector_Templates_with_Border
{
    gridTemplateColumns: Using_Pixels;
    gridTemplateRows: `repeat(${number}, ${Using_Pixels})`;
    borderRadius: Using_Pixels;
    border: `${Using_Pixels} solid ${Hex_or_RGB}`;

};

export type Display_Grid_with_Auto_Rows =   Pick<CSSProperties, "display" | "gridAutoRows">
                                            &
                                            {
                                                display: Display_is_Grid,
                                                gridAutoRows: Specify_Vector_and_Amount_Spanning
                                            };

export type Specifing_Columns_and_Templates_Columns =   Pick<CSSProperties, | "gridColumn" | "gridTemplateColumns">
                                                        & 
                                                        { 
                                                        gridColumn: Specify_Vector_and_Amount_Spanning,
                                                        gridTemplateColumns:    `${number}px repeat(${number}, ${number}px)` | 
                                                                                `${number}px ${number}px` | 
                                                                                `${number}px`
                                                        };

export type All_CSS_of_Hover_Info = Background_Color & Display_Grid_with_Auto_Rows & Specifing_Columns_and_Templates_Columns;

export type Logo_Dimensions =   Pick<CSSProperties, "height" | "width">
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