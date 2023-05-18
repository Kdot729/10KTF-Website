export interface Basic_Scatter
{   
    //Note When you use a "key" that is a string. It's expecting a "value" that is a "number" or string
    // [key: string]: number | string;
    "Date": string;
    "Hash": string;
    "ETH": number;
    "Seller": string;
    "Buyer": string;
}


class Graph
{
    Graph_Name: string;
    Graph_Specificity: string;
    Stockroom_Item: string;
    
    constructor() 
    {
        let String_Url = this.Split_Url();

        //Note 4th index is the graph specificity
        this.Graph_Name = String_Url[4];

        //Note 5th index is the graph specificity
        this.Graph_Specificity = String_Url[5];

        //Note 6th index is the stockroom item
        this.Stockroom_Item = String_Url[6];

    }

    Split_Url(): string[]
    {
        let String_Url = window.location.href;
        return String_Url.split("/");
    }

}

export interface Container
{
    SVG_Container: Object,
    Margin_Dictionary: Object,
    Graph_Container: Object
}