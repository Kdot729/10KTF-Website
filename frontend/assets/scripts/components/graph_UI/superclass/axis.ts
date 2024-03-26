import { Determine_if_Data_Needs_to_be_Sliced } from "../../../data/data_functions";
import { useFetch_Array_of_Values } from "../../../custom_hooks/custom_hook";
import { Index_Dictionary } from "../../../type_aliases/graph/api";
import { Axis_Key_Alias } from "../../../type_aliases/graph/categories";

type Axis_Dimension_Alias = Extract<Index_Dictionary, `${"X" | "Y"} Axis`>;

export let Get_Axis_Key_and_Values = (Axis_Dimension: Axis_Dimension_Alias) =>
{
    //Note As any will get rid of the errors
    let [Axis_Values] = useFetch_Array_of_Values(Axis_Dimension) as any;
    let Key_of_Axis = Object.keys(Axis_Values)[0] as Axis_Key_Alias;

    Axis_Values = Determine_if_Data_Needs_to_be_Sliced(Axis_Values[Key_of_Axis]);

    return  {Key_of_Axis, Axis_Values}
};