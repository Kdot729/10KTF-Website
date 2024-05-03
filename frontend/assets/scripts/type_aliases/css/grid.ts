import { CSSProperties } from "react";
import { Background_Color, Using_Pixels } from "./css";

export type Grid_Display = Override_Picked_CSS<"display", Grid_Literal>

export type Base_Grid = Override_Picked_CSS<"display", Grid_Literal> & Override_Picked_CSS<"gridColumn", Vector> &
                        Override_Picked_CSS<"gridRow", Vector>

export type Grid_Literal = "grid";
export type Flex_Literal = "flex";

export type Templating_in_Pixels = `repeat(${number}, ${Using_Pixels})`
type Spanning = `span ${number}`
type Spanning_From = `${number} / ${Spanning}`

type Vector = Spanning_From | Spanning | Using_Pixels | `${number}`;

export type Specify_Vector_in_Pixels = Extract<Vector, Using_Pixels>;

export type Specify_Vector_and_Amount_Spanning = Extract<Vector, Spanning_From>;

export type Two_Columns_in_Pixels = `${Using_Pixels} ${Using_Pixels}`;

export type Format_of_Templates = Using_Pixels | Templating_in_Pixels | Two_Columns_in_Pixels;

export type Override_Picked_CSS<CSS extends keyof CSSProperties, Value> ={[Property in keyof Pick<CSSProperties, CSS>]-?: Value};

type Templating_Columns = Override_Picked_CSS<"gridTemplateColumns", Format_of_Templates>

type Templating_Rows = Override_Picked_CSS<"gridTemplateRows", Format_of_Templates>

type Grid_with_Templating_Columns = Base_Grid & Templating_Columns

export type Template_Column_and_Row = Grid_with_Templating_Columns & Templating_Rows

export type Template_Column_and_Auto_Row =  Grid_with_Templating_Columns & 
                                            Override_Picked_CSS<"gridAutoRows", Using_Pixels>

export type Grid_with_Background_Color = Template_Column_and_Row & Background_Color;

