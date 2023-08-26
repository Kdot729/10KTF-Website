import { Hex_Color } from "./type";

interface Grid_of_Specific_Graph
{
    [key: string]: string;
    display: string;
    gridColumn: string;
    gridRow: string;
    gridTemplateRows: string;
    gridTemplateColumns: string;
    backgroundColor: Hex_Color;
};

interface Grid_of_Specific_Graph_Navlinks
{
    [key: string]: string;
    display: string;
    gridColumn: string;
    gridRow: string;
    backgroundColor: Hex_Color;
};

interface Grid_of_Specific_NFT
{
    [key: string]: string;
    display: string;
    gridColumn: string;
    gridRow: string;
    gridTemplateColumns: string;
    gridTemplateRows: string;
    zIndex: string;
};