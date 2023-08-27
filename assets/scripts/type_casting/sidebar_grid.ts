import { Hex_Color } from "./type";

export interface Grid_of_Sidebar_Elements
{
    [key: string]: string;
    display: string;
    gridColumn: string;
    gridRow: string;
    // gridTemplateRows: string;
    // gridTemplateColumns: string;
    // backgroundColor: Hex_Color;
};

export interface Grid_Has_Templates_Rows_and_Columns extends Grid_of_Sidebar_Elements
{
    gridTemplateRows: string;
    gridTemplateColumns: string;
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
interface Grid_of_Specific_Graph
{
    [key: string]: string;
    // display: string;
    // gridColumn: string;
    // gridRow: string;
    // gridTemplateRows: string;
    // gridTemplateColumns: string;
    // backgroundColor: Hex_Color;
};

interface Grid_of_Specific_Graph_Navlinks
{
    [key: string]: string;
    // display: string;
    // gridColumn: string;
    // gridRow: string;
    // backgroundColor: Hex_Color;
};

interface Grid_of_Specific_NFT
{
    [key: string]: string;
    // display: string;
    // gridColumn: string;
    // gridRow: string;
    // gridTemplateColumns: string;
    // gridTemplateRows: string;
    // zIndex: string;
};