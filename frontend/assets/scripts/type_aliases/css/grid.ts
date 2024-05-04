import { CSSProperties } from "react";
import { Background_Color, Using_Pixels } from "./css";
import { Visible_Overflow } from "./overflow";

export type Override_CSSProperties<CSS_Key extends keyof CSSProperties, CSS_Value extends string> = Record<CSS_Key, CSS_Value>

type Grid_Columns = Override_CSSProperties<"gridTemplateColumns", Vector>
type Grid_Rows = Override_CSSProperties<"gridTemplateRows", Vector> | Override_CSSProperties<"gridAutoRows", Vector>

type Specify_Grid_Dimensions<Columns extends Grid_Columns, Rows extends Grid_Rows> = Base_Grid & Columns & Rows

export type Grid_Literal = "grid";
export type Flex_Literal = "flex";
type Display_Literal = "display"

export type Templating_in_Pixels = `repeat(${number}, ${Using_Pixels})`
type Spanning = `span ${number}`
type Spanning_From = `${number} / ${Spanning}`

type Vector = Spanning_From | Spanning | Using_Pixels | `${number}`;

export type Specify_Vector_in_Pixels = Extract<Vector, Using_Pixels>;

export type Specify_Vector_and_Amount_Spanning = Extract<Vector, Spanning_From>;

export type Two_Columns_in_Pixels = `${Using_Pixels} ${Using_Pixels}`;

export type Format_of_Templates = Using_Pixels | Templating_in_Pixels | Two_Columns_in_Pixels;

export type Grid_Display = Override_CSSProperties<Display_Literal, Grid_Literal>

export type Base_Grid = Grid_Display & Override_CSSProperties<"gridColumn", Spanning_From> &
                    Override_CSSProperties<"gridRow", Spanning_From>

export type Flex_Column_and_Row = Omit<Base_Grid, Display_Literal> & Override_CSSProperties<Display_Literal, Flex_Literal>

type Visible_Grid = Base_Grid & Visible_Overflow

type Pixel_Template_Column = Record<"gridTemplateColumns", Using_Pixels>

type Pixel_Template_Row = Record<"gridTemplateRows", Using_Pixels>

export type Template_Dimensions_Visible_Grid = Visible_Grid & Specify_Grid_Dimensions<Pixel_Template_Column, Pixel_Template_Row>