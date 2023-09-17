import { Display_is_Flex, Display_is_Grid,
        Two_Columns_in_Pixels, Specify_Vector_and_Amount_Spanning,
        Template_Column_and_Row } from "../sidebar/grid_css";
import { Using_Pixels, Background_Color, 
        Background_is_Transparent, Border_Radius,
        Format_of_Border, Border_Bottom } from "../override_css/css";
import { CSSProperties } from "react";
import { Hex_or_RGB } from "../override_css/color";

export type Transparent_Grid_with_Border_Radius =   Border_Radius &
                                                    Background_is_Transparent & 
                                                    Template_Column_and_Row & 
                                                    {
                                                        gridTemplateColumns: Two_Columns_in_Pixels
                                                    };

type Grid_Vector_Templates_with_Border = Template_Column_and_Row & Border_Radius & Pick<CSSProperties, "border">;

export type Single_Column_Repeat_Rows_with_Border = Grid_Vector_Templates_with_Border &
                                {
                                    gridTemplateColumns: Using_Pixels;
                                    gridTemplateRows: `repeat(${number}, ${Using_Pixels})`;
                                    border: Format_of_Border;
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

export type Background_Color_Auto_Rows_and_Template_Columns =   Background_Color & 
                                                                Display_Grid_with_Auto_Rows & 
                                                                Specifing_Columns_and_Templates_Columns &
                                                                Border_Bottom;

export type Logo_Dimensions =   Pick<CSSProperties, "height" | "width"> & 
                                { 
                                    height: "30px", 
                                    width: "30px"
                                };

//TODO Need to short code for Picked_Types_for_Span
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