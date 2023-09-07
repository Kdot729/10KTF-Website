import { Hex_Color } from "./type";
import { CSSProperties } from "react";


type Base_Grid_Attributes = Pick<CSSProperties, "display" | "gridColumn" | "gridRow">; 

type Display_is_Grid = "grid";
type Spanning_Grid = `${number} / span ${number}` | `span ${number}`;
export interface Only_Background_Color extends Base_Grid_Attributes 
{
    display: Display_is_Grid;
    gridColumn: Spanning_Grid;
    gridRow: Spanning_Grid;
};


export interface Grid_of_Sidebar_Elements
{
    [key: string]: string;
    display: string;
    gridColumn: string;
    gridRow: string;
};

export interface Grid_Has_Templates_Rows_and_Columns extends Grid_of_Sidebar_Elements
{
    gridTemplateRows: string;
    gridTemplateColumns: string;

    //Note Overflow is mostly used for the divs. If it's using template row or column it's probably a div
    overflow?: string;
};

export interface Grid_Has_Z_Index extends Grid_Has_Templates_Rows_and_Columns
{
    zIndex: string;
};

export interface Grid_Has_Background_Color extends Grid_Has_Templates_Rows_and_Columns
{
    backgroundColor: Hex_Color;
};

export type Navlinks_Grid = Omit<Grid_Has_Background_Color, 'gridTemplateRows' | 'gridTemplateColumns'>;
