
export class Url
{

    //Note "readonly" means you can't change the variable outside of the constructor

    // Note 4th index is the graph specificity
    public static readonly Graph_Name: string = Url.Split_Url()[4];

    //Note 5th index is the graph specificity
    public static readonly Graph_Specificity: string = Url.Split_Url()[5];

    //Note 6th index is the stockroom item
    public static readonly Stockroom_Item: string = Url.Split_Url()[6];


    static Split_Url(): string[]
    {
        let String_Url = window.location.href;

        //Note Split "String_Url" off the delimiter "/"
        return String_Url.split("/");
    }

}
