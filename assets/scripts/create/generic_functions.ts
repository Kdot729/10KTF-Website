import * as $ from "jquery";
import {Basic_Scatter} from "../graph/interface"

function Get_Data_from_Script(): Basic_Scatter[]
{    
    //Note Gets the data
    //Note "JSON.parse" will convert it to an array holding the dictionary
    return JSON.parse($("#data-json").text());
}

export {Get_Data_from_Script}