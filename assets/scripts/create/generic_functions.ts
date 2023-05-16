import * as $ from "jquery";

//Note "Object[]" means an array of objects

function Get_Data(): Object[]
{    
    //Note Gets the data
    //Note "JSON.parse" will convert it to an array holding the dictionary
    return JSON.parse($("#data-json").text());
}

export {Get_Data}