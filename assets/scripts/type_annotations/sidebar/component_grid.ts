import { Grid_Templates_Rows_and_Columns, 
        Grid_with_Background_Color, 
        Grid_with_Background_Color_and_Border_Radius_and_No_Template_Columns,
        Grid_Templates_Columns_and_Auto_Rows, 
        Two_Columns_in_Pixels, Display_is_Flex,
        Grid_of_Sidebar_Elements } from "./grid_css";
import { Override_Root_CSS_Overflow_to_Visible } from "../overflow_css";
import { Z_Index, Using_Pixels } from "../css";
import { Only_Background_Color } from "../../custom_hooks/hover_effects";
export interface CSS_of_Specific_NFT extends Grid_Templates_Rows_and_Columns, Z_Index, Override_Root_CSS_Overflow_to_Visible
{
    gridTemplateColumns: `${number}px`,
    gridTemplateRows: `${number}px`,
    zIndex: `${number}`;
};

export type All_CSS_of_Specific_NFT = CSS_of_Specific_NFT & Only_Background_Color;

export interface CSS_of_Div_of_Navlinks extends Grid_Templates_Rows_and_Columns, Override_Root_CSS_Overflow_to_Visible
{
    gridTemplateColumns: `repeat(${number}, ${Using_Pixels})`,
    gridTemplateRows: `repeat(${number}, ${Using_Pixels})`,
};

export type Pre_CSS_of_Specific_Graph = Omit<CSS_of_Specific_NFT, "zIndex">;
export type CSS_of_Specific_Graph = Grid_with_Background_Color & Override_Root_CSS_Overflow_to_Visible;

export interface CSS_of_Div_Holding_Image_and_Span_of_NFT extends Grid_with_Background_Color_and_Border_Radius_and_No_Template_Columns
{
    gridTemplateColumns: Two_Columns_in_Pixels;
};
export interface CSS_of_Tooltip_Container extends Grid_with_Background_Color_and_Border_Radius_and_No_Template_Columns
{
    "gridTemplateColumns": Two_Columns_in_Pixels;
    "borderRadius": Using_Pixels;
    "backgroundColor": "transparent";
};

export type CSS_of_Navlinks =   Omit<Grid_with_Background_Color, 'gridTemplateRows' | 'gridTemplateColumns' | "display"> 
                                & 
                                { "display": Display_is_Flex };

export type CSS_of_Graphs_of_NFT = Grid_Templates_Columns_and_Auto_Rows & Z_Index & Override_Root_CSS_Overflow_to_Visible;

export type Pre_CSS_of_Specific_Graph_Navlinks = Omit<Grid_of_Sidebar_Elements, "display"> & { "display": Display_is_Flex };