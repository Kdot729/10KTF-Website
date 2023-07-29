import { Determine_Width_Accounting_for_Sidebar } from "../helper";
import { useFetch_Array_of_Values } from "../../../data/custom_hooks/custom_hook";
import { scaleBand, ScaleBand } from "d3";

export function Generate_X_Axis_for_Transactions(Index_Dictionary: string): ScaleBand<string>
{
  let Upper_Bound_of_Range = Determine_Width_Accounting_for_Sidebar() * 0.85;
  let [Array_of_Values] = useFetch_Array_of_Values(Index_Dictionary);
  let Extend_Range = innerWidth - Upper_Bound_of_Range;

  return scaleBand()
          .domain(Array_of_Values)
          .range([0, Upper_Bound_of_Range + Extend_Range])
          .paddingInner(0.03)
          .align(0.5);

}