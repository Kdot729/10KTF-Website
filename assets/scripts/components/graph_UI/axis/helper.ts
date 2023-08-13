import { Selector_for_ClassName_for_Width_of_Sidebar } from "../../redux/selector";
import { useParams } from "react-router-dom"

//! Delete Determine_Width_Accounting_for_Sidebar. This is useless. Get rid of the css classes 'collapse' and 'expand'
export function Determine_Width_Accounting_for_Sidebar(): number
{
  let Current_Classname_of_Sidebar = Selector_for_ClassName_for_Width_of_Sidebar();

  if (Current_Classname_of_Sidebar == "collapsed")
  {
    return innerWidth - 100;
  }
  else if (Current_Classname_of_Sidebar == "expanded")
  {
    return innerWidth - 201;
  }
  
}

export function Returning_NFT_From_useParams(): string
{
  let { Type, NFT } = useParams();
  return NFT;
}

export function Returning_Graph_Type_From_useParams(): string
{
  let { Type, NFT } = useParams();
  return Type;
}