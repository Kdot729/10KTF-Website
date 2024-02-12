import { Template_Column_and_Row, 
        Grid_with_Background_Color, 
        Template_Column_and_Auto_Row, 
        Two_Columns_in_Pixels, Display_is_Flex,
        Base_Grid } from "./grid_css";
import { Override_Root_CSS_Overflow_to_Visible } from "../override_css/overflow_css";
import { Z_Index, Using_Pixels } from "../override_css/css";
import { Background_Color } from "../override_css/css";

export interface Overflow_Grid extends Template_Column_and_Row, Override_Root_CSS_Overflow_to_Visible
{
    gridTemplateColumns: Using_Pixels;
    gridTemplateRows: Using_Pixels;
};
export type Overflow_and_Z_Index_Grid = Overflow_Grid & Z_Index;

export type Overflow_Z_Index_and_Background_Color_Grid = Overflow_and_Z_Index_Grid & Background_Color;

export interface Double_Pixel_Column_and_Single_Pixel_Row_Grid extends Template_Column_and_Row 
{ 
    gridTemplateColumns: Two_Columns_in_Pixels;
    gridTemplateRows: Using_Pixels;
};

export type Visible_Template_Column_and_Auto_Row_Grid = Template_Column_and_Auto_Row & Override_Root_CSS_Overflow_to_Visible;

export type Background_Color_and_Visible_Grid = Grid_with_Background_Color & Override_Root_CSS_Overflow_to_Visible;

export interface Repeating_Vectors_and_Overflow_Grid extends Template_Column_and_Row, Override_Root_CSS_Overflow_to_Visible
{
    gridTemplateColumns: `repeat(${number}, ${Using_Pixels})`;
    gridTemplateRows: `repeat(${number}, ${Using_Pixels})`;
};

export type Flex_Inside_Grid =  Omit<Base_Grid, "display"> & 
                                { "display": Display_is_Flex; };

export type Flex_and_Background_Color_Grid = Flex_Inside_Grid & Background_Color;
