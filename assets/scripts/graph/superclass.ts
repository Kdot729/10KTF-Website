import { Basic_Scatter } from "./interface";

class Graph
{
    Graph_Name: string;
    Graph_Specificity: string;
    Stockroom_Item: string;
    
    constructor() 
    {
        let Parameters_of_Url = this.Split_Url();

        //Note 4th index is the graph specificity
        this.Graph_Name = Parameters_of_Url[4];

        //Note 5th index is the graph specificity
        this.Graph_Specificity = Parameters_of_Url[5];

        //Note 6th index is the stockroom item
        this.Stockroom_Item = Parameters_of_Url[6];

    }

    Split_Url(): string[]
    {
        let String_Url = window.location.href;
        return String_Url.split("/");
    }

    get Data(): Basic_Scatter[]
    {

    //Note Gets the data
    //Note "JSON.parse" will convert it to an array holding the dictionary
    return JSON.parse($("#data-json").text());

    }

}