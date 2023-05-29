import * as generic_functions from "../generic/generic_functions";

class Url
{
    //Note "readonly" means you can't change the variable outside of the constructor
    private readonly Graph_Name: string;
    private readonly Graph_Specificity: string;
    private readonly Stockroom_Item: string;

    constructor() 
    {

        let Parameters_of_Url = generic_functions.Split_Url()
        // Note 4th index is the graph specificity
        this.Graph_Name = Parameters_of_Url[4];

        //Note 5th index is the graph specificity
        this.Graph_Specificity = Parameters_of_Url[5];

        //Note 6th index is the stockroom item
        this.Stockroom_Item = Parameters_of_Url[6];

    }
}