import { CSSProperties } from "react";
import { Background_Color } from "../css";
import { Using_Pixels, Border_Radius } from "../css";

export type Base_Grid = Pick<CSSProperties, "display" | "gridColumn" | "gridRow">
                        &
                        {
                            display: Display_is_Grid;
                            gridColumn: Vector;
                            gridRow: Vector;
                        };


export type Display_is_Grid = "grid";
export type Display_is_Flex = "flex";

type Vector = `${number} / span ${number}` | `span ${number}` | `${number}`;

export type Specify_Vector_and_Amount_Spanning = Extract<Vector, `${number} / span ${number}`>;


export type Template_Row_and_Column =   Base_Grid &
                                        Pick<CSSProperties, "gridTemplateRows" | "gridTemplateColumns"> &
                                        {
                                            gridTemplateRows: Format_of_Templates;
                                            gridTemplateColumns: Format_of_Templates;
                                        };

export type Template_Column_and_Auto_Row =  Base_Grid &
                                            Pick<CSSProperties, "gridAutoRows" | "gridTemplateColumns"> &
                                            {
                                                gridAutoRows: Using_Pixels;
                                                gridTemplateColumns: Format_of_Templates;
                                            };

export type Format_of_Templates = Using_Pixels | `repeat(${number}, ${Using_Pixels})`;

export type Two_Columns_in_Pixels = `${Using_Pixels} ${Using_Pixels}`;

export type Grid_with_Background_Color = Template_Row_and_Column & Background_Color;

export type Background_Color_and_Border_Radius = Pick<CSSProperties, "backgroundColor"> & Border_Radius;;
export type Grid_with_Background_Color_and_Border_Radius_and_No_Template_Columns = Omit<Template_Row_and_Column, "gridTemplateColumns"> & 
                                                                                    Background_Color_and_Border_Radius;
