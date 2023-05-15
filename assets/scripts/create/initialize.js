import {Create_Basic_Scatter} from "./scatter.js"
import {Create_Volume_Bar_Graph} from "./bar.js"
function Initialize_Graph()
{
    //Important This function won't work on the "home" page
    let String_Url = window.location.href;
    let Split_Url = String_Url.split("/");
  
    let Url_Dictionary =  {"Graph Name": Split_Url[4],
                        "Graph Specificity": Split_Url[5],
                        "Stockroom Item": Split_Url[6]};
    console.table(Url_Dictionary)
    switch (Url_Dictionary["Graph Name"]) 
    {
        case "scatter":
            Decide_Scatter(Url_Dictionary["Graph Specificity"]);
            break;
        case "bar":
            Decide_Bar(Url_Dictionary["Graph Specificity"]);
            break;

        }
}

function Decide_Scatter(graph_specificity)
{

    switch (graph_specificity)
    {
        case "basic":
            Create_Basic_Scatter();
            break;
    }
}

function Decide_Bar(graph_specificity)
{

    switch (graph_specificity)
    {
        case "volume":
            Create_Volume_Bar_Graph();
            break;
    }
}


export {Initialize_Graph}