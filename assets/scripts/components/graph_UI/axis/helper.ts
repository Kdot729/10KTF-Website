import { Selector_for_ClassName_for_Width_of_Sidebar } from "../../redux/selector";
import { useParams } from "react-router-dom"

export function Determine_Width_Accounting_for_Sidebar(): number
{
  //TODO Change variable name in this function
  let Current_Classname_of_Sidebar = Selector_for_ClassName_for_Width_of_Sidebar();
  let Upper_Bound_from_Data;
  let testing;
  if (Current_Classname_of_Sidebar == "collapsed")
  {
    Upper_Bound_from_Data = Math.floor(innerWidth * 0.85);
    testing = 0;

  }
  else if (Current_Classname_of_Sidebar == "expanded")
  {
    Upper_Bound_from_Data = Math.floor((innerWidth - 150) * 0.932);
    testing = 100;
  }
  let Leftover_Space_of_Graph = innerWidth - Upper_Bound_from_Data;
  let Fill_Entire_Spacie_of_Graph = Upper_Bound_from_Data + Leftover_Space_of_Graph;
  let testing_total = Fill_Entire_Spacie_of_Graph - testing;
  console.log(testing_total)
  return testing_total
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