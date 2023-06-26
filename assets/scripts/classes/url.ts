// export class Url
// {

//     //Note "readonly" means you can't change the variable outside of the constructor

//     //Note 4th index is the "Graph_Name"
//     private static readonly Graph_Name: string = Url.Split_Url()[4];

//     //Note 5th index is the "Graph_Specificity"
//     private static readonly Graph_Specificity: string = Url.Split_Url()[5];

//     //Note 6th index is the "Stockroom_Item"
//     private static readonly Stockroom_Item: string = Url.Split_Url()[6];


//     static Split_Url(): string[]
//     {
//         //Example "String_Url" would be "http://127.0.0.1:8000/graph/scatter/basic/thimble/"
//         let String_Url = window.location.href;

//         //Note Split "String_Url" off the delimiter "/"
//         //Example The array of "String_Url.split("/")" would [ "http:", "", "127.0.0.1:8000", "graph", "scatter", "basic", "thimble", "" ]
//         return String_Url.split("/");
//     }

//     static get Get_Graph_Specificity(): string
//     {
//         return Url.Graph_Specificity;
//     }

// }
