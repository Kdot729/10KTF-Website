import { CSSProperties } from "react";
import { Background_Color, Using_Pixels } from "./css";

export type Base_Grid = Pick<CSSProperties, "display" | "gridColumn" | "gridRow">
                        &
                        {
                            display: Display_is_Grid;
                            gridColumn: Vector;
                            gridRow: Vector;
                        };
                        
export type Display_is_Grid = "grid";
export type Display_is_Flex = "flex";

export type Templating_in_Pixels = `repeat(${number}, ${Using_Pixels})`
type Spanning = `span ${number}`
type Spanning_From = `${number} / ${Spanning}`

type Vector = Spanning_From | Spanning | Using_Pixels | `${number}`;

export type Specify_Vector_in_Pixels = Extract<Vector, Using_Pixels>;

export type Specify_Vector_and_Amount_Spanning = Extract<Vector, Spanning_From>;

export type Two_Columns_in_Pixels = `${Using_Pixels} ${Using_Pixels}`;

export type Format_of_Templates = Using_Pixels | Templating_in_Pixels | Two_Columns_in_Pixels;

type Override_Picked_CSS<CSS extends keyof CSSProperties, Value> ={[Property in keyof Pick<CSSProperties, CSS>]-?: Value};

type Templating_Columns = Override_Picked_CSS<"gridTemplateColumns", Format_of_Templates>

type Templating_Rows = Override_Picked_CSS<"gridTemplateRows", Format_of_Templates>

export type Template_Column_and_Row =   Base_Grid &
                                        Pick<CSSProperties, "gridTemplateRows" | "gridTemplateColumns"> &
                                        {
                                            gridTemplateColumns: Format_of_Templates;
                                            gridTemplateRows: Format_of_Templates;
                                        };

export type Template_Column_and_Auto_Row =  Base_Grid &
                                            Pick<CSSProperties, "gridAutoRows" | "gridTemplateColumns"> &
                                            {
                                                gridTemplateColumns: Format_of_Templates;
                                                gridAutoRows: Using_Pixels;
                                            };

export type Grid_with_Background_Color = Template_Column_and_Row & Background_Color;

