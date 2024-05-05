import { CSSProperties } from "react";
import { Background_Color, Pixel_Number, Z_Index } from "./css";
import { Visible_Overflow } from "./overflow";

//#region Literals
export type Grid_Literal = "grid";
export type Flex_Literal = "flex";
type Display_Literal = "display"
//#endregion

//#region Template Literals
export type Repeat_Pixel_Vector = `repeat(${number}, ${Pixel_Number})`
type Span_Amount = `${number} / span ${number}`
type Double_Pixel_Vectors = `${Pixel_Number} ${Pixel_Number}`;
//#endregion

//#region Extending in Generic
type Vector = Span_Amount | Pixel_Number | Double_Pixel_Vectors | Repeat_Pixel_Vector;

type Grid_Columns = Override_CSSProperties<"gridTemplateColumns", Vector>
type Grid_Rows = Override_CSSProperties<"gridTemplateRows", Vector> | Override_CSSProperties<"gridAutoRows", Vector>
//#endregion

//#region Generic
export type Override_CSSProperties<CSS_Key extends keyof CSSProperties, CSS_Value extends string> = Record<CSS_Key, CSS_Value>

type Specify_Vector<Columns extends Grid_Columns, Rows extends Grid_Rows> = Base_Grid & Columns & Rows
//#endregion

//#region Columns/Rows
type Single_Pixel_Column = Override_CSSProperties<"gridTemplateColumns", Pixel_Number>

type Single_Pixel_Row = Override_CSSProperties<"gridTemplateRows", Pixel_Number>

type Repeat_Pixel_Columns = Override_CSSProperties<"gridTemplateColumns", Repeat_Pixel_Vector>

type Repeat_Pixel_Rows = Override_CSSProperties<"gridTemplateRows", Repeat_Pixel_Vector>

type Double_Pixel_Column = Override_CSSProperties<"gridTemplateColumns", Double_Pixel_Vectors>

type Auto_Rows = Override_CSSProperties<"gridAutoRows", Pixel_Number>
//#endregion

export type Grid_Display = Override_CSSProperties<Display_Literal, Grid_Literal>

export type Base_Grid = Grid_Display & Override_CSSProperties<"gridColumn", Span_Amount> &
                    Override_CSSProperties<"gridRow", Span_Amount>

export type Flex_Column_and_Row = Omit<Base_Grid, Display_Literal> & Override_CSSProperties<Display_Literal, Flex_Literal>

type Visible_Grid = Base_Grid & Visible_Overflow

export type Single_Column_and_Row_Visible_Grid = Visible_Grid & Specify_Vector<Single_Pixel_Column, Single_Pixel_Row>

export type Z_Index_Single_Column_and_Row_Visible_Grid = Single_Column_and_Row_Visible_Grid & Z_Index

export type Double_Column_and_Single_Row_Grid = Base_Grid & Specify_Vector<Double_Pixel_Column, Single_Pixel_Row>

export type Repeat_Vectors_Visible_Grid = Visible_Grid & Specify_Vector<Repeat_Pixel_Columns, Repeat_Pixel_Rows>

export type Auto_Rows_Visible_Grid = Omit<Visible_Grid, "gridRow"> & 
                                    Override_CSSProperties<"gridRow", `${number}`> & 
                                    Single_Pixel_Column & Auto_Rows