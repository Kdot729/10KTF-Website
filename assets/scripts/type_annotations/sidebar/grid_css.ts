import { CSSProperties } from "react";
import { Only_Background_Color } from "../../custom_hooks/hover_effects";
import { Override_Root_CSS_Overflow_to_Visible } from "../overflow_css";

type Base_Grid_Attributes = Pick<CSSProperties, "display" | "gridColumn" | "gridRow">; 

export type Display_is_Grid = "grid";
export type Display_is_Flex = "flex";

type Spanning_Grid = `${number} / span ${number}` | `span ${number}`;
export interface Grid_of_Sidebar_Elements extends Base_Grid_Attributes 
{
    display: Display_is_Grid;
    gridColumn: Spanning_Grid;
    gridRow: Spanning_Grid;
};

export type Using_Pixels = `${number}px`;

type Grid_Templates = Pick<CSSProperties, "gridTemplateRows" | "gridTemplateColumns">; 
type Grid_Templates_Format = Using_Pixels | `repeat(${number}, ${Using_Pixels})`;

export interface Grid_Has_Templates_Rows_and_Columns extends Grid_of_Sidebar_Elements, Grid_Templates
{
    gridTemplateRows: Grid_Templates_Format;
    gridTemplateColumns: Grid_Templates_Format;
};

export type Z_Index = Pick<CSSProperties, "zIndex">;

export type Two_Columns_in_Pixels = `${Using_Pixels} ${Using_Pixels}`;

export type Grid_with_Background_Color = Grid_Has_Templates_Rows_and_Columns & Only_Background_Color;


type Border_Radius = Pick<CSSProperties, "borderRadius">;

export type Extending_Interfaces_Necessary_for_Tooltip_Container = Omit<Grid_Has_Templates_Rows_and_Columns, "gridTemplateColumns"> & Pick<CSSProperties, "backgroundColor"> & Border_Radius;
