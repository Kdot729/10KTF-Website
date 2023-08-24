import { Selector_for_ClassName_for_Width_of_Sidebar } from "../redux/selector";
import { useParams } from "react-router-dom"

//! Delete Determine_Width_Accounting_for_Sidebar. This is useless. Get rid of the css classes 'collapse' and 'expand'
export function Determine_Width_Accounting_for_Sidebar(): number
{
    //TODO Need to fix the return value. Scatter and Heatmap look bad
    return innerWidth - 100;
  
}
