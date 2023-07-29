import { Determine_Width_Accounting_for_Sidebar } from "../helper";
import { useFetch_Array_of_Values } from "../../../data/custom_hooks/custom_hook";
import { scaleBand, ScaleBand } from "d3";

export function Generate_X_Axis_for_Bar(Index_Dictionary: string): ScaleBand<string>
{
  let Upper_Bound_of_Range_from_Sidebar = Determine_Width_Accounting_for_Sidebar() * 0.85;
  let [Array_of_Values] = useFetch_Array_of_Values(Index_Dictionary);

  //TODO Limit the amount of bar so it's now a mess. Testing. Delete later
  Array_of_Values = Array_of_Values.slice(0, 4);

  let Extend_Range = innerWidth - Upper_Bound_of_Range_from_Sidebar;

  return scaleBand()
          .domain(Array_of_Values)
          .range([0, Upper_Bound_of_Range_from_Sidebar + Extend_Range])
          .paddingInner(0.03)
          .align(0.5);

}