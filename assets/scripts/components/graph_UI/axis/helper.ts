import { Selector_for_ClassName_for_Width_of_Sidebar } from "../../redux/selector";
import { useParams } from "react-router-dom"

export function Determine_Width_Accounting_for_Sidebar(): number
{
  let Current_Classname_of_Sidebar = Selector_for_ClassName_for_Width_of_Sidebar();

  if (Current_Classname_of_Sidebar == "collapsed")
  {
    console.log((innerWidth * 0.85))
    return (innerWidth * 0.85);

  }
  else if (Current_Classname_of_Sidebar == "expanded")
  {
    console.log((innerWidth - 150) * 0.932)
    return (innerWidth - 150) * 0.932;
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