import {Create_Basic_Scatter} from "./scatter.js"
import {Create_Volume_Bar_Graph} from "./bar.js"
function Initialize_Graph()
{
    //Important This function won't work on the "home" page
    // let String_Url = window.location.href;
    // let Split_Url = String_Url.split("/");
  
    // let Url_Dictionary =  {"Graph Name": Split_Url[4],
    //                     "Graph Specificity": Split_Url[5],
    //                     "Stockroom Item": Split_Url[6]};
    // console.table(Url_Dictionary)
    switch (Get_Graph_Name()) 
    {
        case "scatter":
            Decide_Scatter();
            break;
        case "bar":
            Decide_Bar();
            break;

        }
}

//Important This function won't work on the "home" page
function Get_Graph_Name()
{
    //Note 4th index is the graph pecificity
    return Split_Url()[4];
}

//Important This function won't work on the "home" page
function Get_Graph_Specificity()
{
    //Note 5th index is the graph specificity
    return Split_Url()[5];
}

function Split_Url()
{
    let String_Url = window.location.href;
    return String_Url.split("/");
}

function Decide_Scatter()
{

    switch (Get_Graph_Specificity())
    {
        case "basic":
            Create_Basic_Scatter();
            break;
    }
}

function Decide_Bar()
{

    switch (Get_Graph_Specificity())
    {
        case "volume":
            Create_Volume_Bar_Graph();
            break;
    }
}


export {Initialize_Graph}