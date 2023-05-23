import * as type_casting from "./type"
export interface Basic_Scatter
{   
    //Note When you use a "key" that is a string. It's expecting a "value" that is a "number" or "string"
    [key: string]: number | string;
    "Date": string;
    "Hash": string;
    "ETH": number;
    "Seller": string;
    "Buyer": string;
}

export interface Monthly_Volume
{
    //Note When you use a "key" that is a string. It's expecting a "value" that is a "number" or "string"
    [key: string]: number | string;
    "Month Year": string;
    "Monday": number;
    "Tuesday": number;
    "Wednesday": number;
    "Thrusday": number;
    "Friday": number;
    "Saturday": number;
    "Sunday": number;
    "Total Month Sum": number;
}

// export interface Axis_Interface
// {
//     Create_X_Axis: type_casting.Type_of_Create_X_Axis;
//     Create_Y_Axis: type_casting.Type_of_Create_Y_Axis;
    
//     Generate_X_Axis: type_casting.Type_of_Generate_X_Axis;
//     Generate_Y_Axis: type_casting.Type_of_Generate_Y_Axis;

// }

export interface Axis_Interface
{
    Create_X_Axis(X_Axis_Generator: type_casting.Type_of_X_Axis): d3.Axis<d3.AxisDomain>
    Create_Y_Axis(Y_Axis_Generator: d3.ScaleLinear<number, number, never>): d3.Axis<d3.AxisDomain>

    Generate_X_Axis(Graph_Width: number): type_casting.Return_Type_of_X_Axis
    Generate_Y_Axis(Graph_Height: number, Maximum_Plot: number): type_casting.Return_Type_of_Y_Axis
}

export interface Container
{
    SVG_Container: Object,
    Margin_Dictionary: Object,
    Graph_Container: Object
}