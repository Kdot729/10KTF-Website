import { CSSProperties } from "react";
import { Only_Background_Color } from "../../custom_hooks/hover_effects";
import { Overflow_Values } from "../overflow_css";
import { Override_Root_CSS_Overflow_to_Visible } from "../overflow_css";

type Base_Grid_Attributes = Pick<CSSProperties, "display" | "gridColumn" | "gridRow">; 

type Display_is_Grid = "grid";
type Display_is_Flex = "flex";

type Spanning_Grid = `${number} / span ${number}` | `span ${number}`;
export interface Grid_of_Sidebar_Elements extends Base_Grid_Attributes 
{
    display: Display_is_Grid;
    gridColumn: Spanning_Grid;
    gridRow: Spanning_Grid;
};

type Grid_Templates = Pick<CSSProperties, "gridTemplateRows" | "gridTemplateColumns">; 
type Grid_Templates_Format = `${number}px` | `repeat(${number}, ${number}px)`;

export interface Grid_Has_Templates_Rows_and_Columns extends Grid_of_Sidebar_Elements, Grid_Templates
{
    gridTemplateRows: Grid_Templates_Format;
    gridTemplateColumns: Grid_Templates_Format;

    //Note Overflow is mostly used for the divs. If it's using template row or column it's probably a div
    // overflow?: Overflow_Values;
};

type Z_Index = Pick<CSSProperties, "zIndex">;
export interface CSS_of_Specific_NFT extends Grid_Has_Templates_Rows_and_Columns, Z_Index, Override_Root_CSS_Overflow_to_Visible
{
    gridTemplateColumns: `${number}px`,
    gridTemplateRows: `${number}px`,
    zIndex: `${number}`;
};

type Two_Columns_in_Pixels = `${number}px ${number}px`;
export interface CSS_of_Div_Holding_Image_and_Span_of_NFT extends Extending_Interfaces_Necessary_for_Tooltip_Container
{
    gridTemplateColumns: Two_Columns_in_Pixels
};

export type Grid_Has_Background_Color = Grid_Has_Templates_Rows_and_Columns & Only_Background_Color;

export type CSS_of_Specific_Graph = Grid_Has_Background_Color & Override_Root_CSS_Overflow_to_Visible

type Using_Pixels = `${number}px`;
type Border_Radius = Pick<CSSProperties, "borderRadius">;

type Extending_Interfaces_Necessary_for_Tooltip_Container = Omit<Grid_Has_Templates_Rows_and_Columns, "gridTemplateColumns"> & Pick<CSSProperties, "backgroundColor"> & Border_Radius;
export interface CSS_of_Tooltip_Container extends Extending_Interfaces_Necessary_for_Tooltip_Container
{
    "gridTemplateColumns": Two_Columns_in_Pixels;
    "borderRadius": Using_Pixels;
    "backgroundColor": "transparent";
};

export type CSS_of_Navlinks =    Omit<Grid_Has_Background_Color, 'gridTemplateRows' | 'gridTemplateColumns' | "display"> 
                                & 
                                { "display": Display_is_Flex };
