import { Template_Column_and_Row, 
        Grid_with_Background_Color, 
        Template_Column_and_Auto_Row, 
        Two_Columns_in_Pixels, Flex_Literal,
        Base_Grid, 
        Templating_in_Pixels,
        Override_Picked_CSS} from "./grid";
import { Visible_Overflow } from "./overflow";
import { Z_Index, Using_Pixels } from "./css";
import { Background_Color } from "./css";

type Templating_Columns_in_Pixels = Override_Picked_CSS<"gridTemplateColumns", Using_Pixels>
type Templating_Rows_in_Pixels = Override_Picked_CSS<"gridTemplateRows", Using_Pixels>

type Template_Column_and_Row_with_Rows_in_Pixels = Omit<Template_Column_and_Row, "gridTemplateRows"> & Templating_Rows_in_Pixels

export type Overflow_Grid = Omit<Template_Column_and_Row_with_Rows_in_Pixels, "gridTemplateColumns"> & 
                            Visible_Overflow & Templating_Columns_in_Pixels

export type Overflow_and_Z_Index_Grid = Overflow_Grid & Z_Index

export type Overflow_Z_Index_and_Background_Color_Grid = Overflow_and_Z_Index_Grid & Background_Color

export type Double_Pixel_Column_and_Single_Pixel_Row_Grid = Base_Grid &
                                                            Templating_Rows_in_Pixels &
                                                            Override_Picked_CSS<"gridTemplateColumns", Two_Columns_in_Pixels>

export type Visible_Template_Column_and_Auto_Row_Grid = Template_Column_and_Auto_Row & Visible_Overflow

export type Background_Color_and_Visible_Grid = Grid_with_Background_Color & Visible_Overflow

export type Repeating_Vectors_and_Overflow_Grid = Template_Column_and_Row & Visible_Overflow & 
                                                    Override_Picked_CSS<"gridTemplateColumns", Templating_in_Pixels> & 
                                                    Override_Picked_CSS<"gridTemplateRows", Templating_in_Pixels>

export type Flex_Inside_Grid =  Omit<Base_Grid, "display"> & 
                                {"display": Flex_Literal}

export type Flex_and_Background_Color_Grid = Flex_Inside_Grid & Background_Color
