import * as $ from "jquery";

function Get_Data(): Object[]
{    
    //Note Gets the data
    //Note "JSON.parse" will convert it to an array holding the dictionary
    return JSON.parse($("#data-json").text());
}

export {Get_Data}