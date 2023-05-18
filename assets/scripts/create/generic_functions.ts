import * as $ from "jquery";
import {Basic_Scatter} from "./interface"

function Get_Data(): Basic_Scatter[]
{    
    //Note Gets the data
    //Note "JSON.parse" will convert it to an array holding the dictionary
    console.table(JSON.parse($("#data-json").text()))
    return JSON.parse($("#data-json").text());
}

export {Get_Data}