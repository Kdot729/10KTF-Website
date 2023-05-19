import { Basic_Scatter } from "./interface";

export abstract class Base_Graph
{
    //Note "readonly" means you can't change the variable outside of the constructor
    readonly Graph_Name: string;
    readonly Graph_Specificity: string;
    readonly Stockroom_Item: string;
    readonly Data: Basic_Scatter[];
    
    constructor() 
    {
        let Parameters_of_Url = this.Split_Url();

        //Note 4th index is the graph specificity
        this.Graph_Name = Parameters_of_Url[4];

        //Note 5th index is the graph specificity
        this.Graph_Specificity = Parameters_of_Url[5];

        //Note 6th index is the stockroom item
        this.Stockroom_Item = Parameters_of_Url[6];

        this.Data = this.Get_Data_from_Script_Tag;

    }

    Split_Url(): string[]
    {
        let String_Url = window.location.href;
        return String_Url.split("/");
    }



    get Get_Data_from_Script_Tag(): Basic_Scatter[]
    {

    //Note "JSON.parse" will convert it to an array. Each index will hold a dictionary
    return JSON.parse($("#data-json").text());

    }

    abstract Create_Graph(): void;

}