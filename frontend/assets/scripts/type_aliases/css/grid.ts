import { CSSProperties } from "react";
import { Background_Color, Pixel_Number, Z_Index } from "./css";
import { Visible_Overflow } from "./overflow";

//#region Literals
export type Grid_Literal = "grid";
export type Flex_Literal = "flex";
type Display_Literal = "display"
//#endregion

//#region Generic
export type Override_CSSProperties<CSS_Key extends keyof CSSProperties, CSS_Value extends string> = Record<CSS_Key, CSS_Value>

type Specify_Grid_Dimensions<Columns extends Grid_Columns, Rows extends Grid_Rows> = Base_Grid & Columns & Rows
//#endregion

type Grid_Columns = Override_CSSProperties<"gridTemplateColumns", Vector>
type Grid_Rows = Override_CSSProperties<"gridTemplateRows", Vector> | Override_CSSProperties<"gridAutoRows", Vector>

export type Templating_in_Pixels = `repeat(${number}, ${Pixel_Number})`
type Spanning_From = `${number} / span ${number}`

type Vector = Spanning_From | Pixel_Number | Two_Vectors_in_Pixels | Templating_in_Pixels;

export type Two_Vectors_in_Pixels = `${Pixel_Number} ${Pixel_Number}`;

export type Grid_Display = Override_CSSProperties<Display_Literal, Grid_Literal>

export type Base_Grid = Grid_Display & Override_CSSProperties<"gridColumn", Spanning_From> &
                    Override_CSSProperties<"gridRow", Spanning_From>

export type Flex_Column_and_Row = Omit<Base_Grid, Display_Literal> & Override_CSSProperties<Display_Literal, Flex_Literal>

type Visible_Grid = Base_Grid & Visible_Overflow

type Pixel_Template_Column = Record<"gridTemplateColumns", Pixel_Number>

type Pixel_Template_Row = Record<"gridTemplateRows", Pixel_Number>

type Repeat_Template_Column = Record<"gridTemplateColumns", Templating_in_Pixels>

type Repeat_Template_Row = Record<"gridTemplateRows", Templating_in_Pixels>

type Two_Columns_in_Pixels = Record<"gridTemplateColumns", Two_Vectors_in_Pixels>

export type Template_Dimensions_Visible_Grid = Visible_Grid & Specify_Grid_Dimensions<Pixel_Template_Column, Pixel_Template_Row>

export type Z_Index_Template_Dimensions_Visible_Grid = Template_Dimensions_Visible_Grid & Z_Index

export type Two_Columns_with_Template_Rows = Base_Grid & Specify_Grid_Dimensions<Two_Columns_in_Pixels, Pixel_Template_Row>

export type Repeat_Vectors_Visible_Grid = Visible_Grid & Specify_Grid_Dimensions<Repeat_Template_Column, Repeat_Template_Row>