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


type Grid_Templates = Pick<CSSProperties, "gridTemplateRows" | "gridTemplateColumns">; 
type Grid_Template_Column_and_Auto_Row = Pick<CSSProperties, "gridAutoRows" | "gridTemplateColumns">; 
export type Grid_Templates_Format = Using_Pixels | `repeat(${number}, ${Using_Pixels})`;

export interface Grid_Templates_Rows_and_Columns extends Grid_of_Sidebar_Elements, Grid_Templates
{
    gridTemplateRows: Grid_Templates_Format;
    gridTemplateColumns: Grid_Templates_Format;
};

export interface Grid_Templates_Columns_and_Auto_Rows extends Grid_of_Sidebar_Elements, Grid_Template_Column_and_Auto_Row
{
    gridAutoRows: Using_Pixels;
    gridTemplateColumns: Grid_Templates_Format;
};

export type Two_Columns_in_Pixels = `${Using_Pixels} ${Using_Pixels}`;

export type Grid_with_Background_Color = Grid_Templates_Rows_and_Columns & Background_Color;

export type Background_Color_and_Border_Radius = Pick<CSSProperties, "backgroundColor"> & Border_Radius;;
export type Grid_with_Background_Color_and_Border_Radius_and_No_Template_Columns = Omit<Grid_Templates_Rows_and_Columns, "gridTemplateColumns"> & Background_Color_and_Border_Radius;
