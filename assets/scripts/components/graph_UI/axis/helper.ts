import { Selector_for_ClassName_for_Width_of_Sidebar } from "../../redux/selector";
import { useParams } from "react-router-dom"

//! Delete Determine_Width_Accounting_for_Sidebar. This is useless. Get rid of the collapse and expand
// export function Determine_Width_Accounting_for_Sidebar(): number
// {
//   let Current_Classname_of_Sidebar = Selector_for_ClassName_for_Width_of_Sidebar();
//   let Initial_Upper_Bound;
//   let Graph_Needs_to_be_Shifted;
//   if (Current_Classname_of_Sidebar == "collapsed")
//   {
//     Initial_Upper_Bound = Math.floor(innerWidth * 0.85);
//     Graph_Needs_to_be_Shifted = 0;

//   }
//   else if (Current_Classname_of_Sidebar == "expanded")
//   {
//     Initial_Upper_Bound = Math.floor((innerWidth - 150) * 0.932);
//     Graph_Needs_to_be_Shifted = 100;
//   }
  
//   let The_Extra_Space_from_Graph = innerWidth - Initial_Upper_Bound;
//   let Fill_Entire_Space_of_Graph = Initial_Upper_Bound + The_Extra_Space_from_Graph;
//   let Final_Upper_Bound = Fill_Entire_Space_of_Graph - Graph_Needs_to_be_Shifted;
//   return Final_Upper_Bound
// }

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