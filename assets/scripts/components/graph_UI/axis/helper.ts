import { Selector_for_ClassName_for_Width_of_Sidebar } from "../../redux/selector";

export function Determine_Width_Accounting_for_Sidebar(): number
{
  let Current_Classname_of_Sidebar = Selector_for_ClassName_for_Width_of_Sidebar();

  if (Current_Classname_of_Sidebar == "collapsed")
  {
    return innerWidth;

  }
  else if (Current_Classname_of_Sidebar == "expanded")
  {
    return innerWidth - 150;
  }
}