import { Template_Column_and_Row, 
        Grid_with_Background_Color, 
        Template_Column_and_Auto_Row, 
        Two_Columns_in_Pixels, Display_is_Flex,
        Base_Grid } from "./grid_css";
import { Override_Root_CSS_Overflow_to_Visible } from "../overflow_css";
import { Z_Index, Using_Pixels } from "../css";
import { Background_Color } from "../css";
export interface Overflow_and_Z_Index_Grid extends Template_Column_and_Row, Z_Index, Override_Root_CSS_Overflow_to_Visible
{
    gridTemplateColumns: Using_Pixels;
    gridTemplateRows: Using_Pixels;
    zIndex: `${number}`;
};

export interface Overflow_Grid extends Template_Column_and_Row, Override_Root_CSS_Overflow_to_Visible
{
    gridTemplateColumns: Using_Pixels;
    gridTemplateRows: Using_Pixels;
};

export type Overflow_Z_Index_and_Background_Color_Grid = Overflow_and_Z_Index_Grid & Background_Color;

export type CSS_of_Container_for_Image_and_NFT =    Template_Column_and_Row & 
                                                    { 
                                                        gridTemplateColumns: Two_Columns_in_Pixels,
                                                        gridTemplateRows: Using_Pixels
                                                    };

export type CSS_of_Graphs_of_NFT = Template_Column_and_Auto_Row & Z_Index & Override_Root_CSS_Overflow_to_Visible;

export type Pre_CSS_of_Specific_Graph = Omit<Overflow_and_Z_Index_Grid, "zIndex">;
export type CSS_of_Specific_Graph = Grid_with_Background_Color & Override_Root_CSS_Overflow_to_Visible;

export interface CSS_of_Div_of_Navlinks extends Template_Column_and_Row, Override_Root_CSS_Overflow_to_Visible
{
    gridTemplateColumns: `repeat(${number}, ${Using_Pixels})`;
    gridTemplateRows: `repeat(${number}, ${Using_Pixels})`;
};

export type Pre_CSS_of_Specific_Graph_Navlinks = Omit<Base_Grid, "display"> & { "display": Display_is_Flex };

export type CSS_of_Navlinks =   Omit<Grid_with_Background_Color, 'gridTemplateRows' | 'gridTemplateColumns' | "display"> 
                                & 
                                { "display": Display_is_Flex };
