import { Selector_for_ClassName_for_Width_of_Sidebar } from "../../redux/selector";
import { useParams } from "react-router-dom"

export function Determine_Width_Accounting_for_Sidebar(): number
{
  let Current_Classname_of_Sidebar = Selector_for_ClassName_for_Width_of_Sidebar();

  if (Current_Classname_of_Sidebar == "collapsed")
  {
    let Testing = Math.floor(innerWidth * 0.85);
    console.log("collapse", Testing)
    return Testing;

  }
  else if (Current_Classname_of_Sidebar == "expanded")
  {
    let Testing = Math.floor((innerWidth - 150) * 0.932);
    console.log("expanded", Testing)
    return Testing;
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