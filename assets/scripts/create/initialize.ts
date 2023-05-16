import {Create_Basic_Scatter} from "./scatter.js"
import {Create_Volume_Bar_Graph} from "./bar.js"
function Initialize_Graph(): void
{
    switch (Get_Graph_Specificity()) 
    {
        case "basic":
            Create_Basic_Scatter();
            break;
        case "volume":
            Create_Volume_Bar_Graph();
            break;

    }
}

//Important This function won't work on the "home" page
function Get_Graph_Name(): string
{
    //Note 4th index is the graph pecificity
    return Split_Url()[4];
}

//Important This function won't work on the "home" page
function Get_Graph_Specificity(): string
{
    //Note 5th index is the graph specificity
    return Split_Url()[5];
}

//Important This function won't work on the "home" page
function Get_Stockroom_Item(): string
{
    //Note 6th index is the stockroom item
    return Split_Url()[6];
}

function Split_Url(): string[]
{
    let String_Url = window.location.href;
    return String_Url.split("/");
}




export {Initialize_Graph}