import { Determine_if_Data_Needs_to_be_Sliced, Values } from "../../../data/data_functions";
import { useFetch_Array_of_Values, Index_Dictionary } from "../../../custom_hooks/custom_hook";
import { Axis_Key_Annotation } from "../../../type_aliases/graph/categories";

type Axis_Dimension = Extract<Index_Dictionary, `${"X" | "Y"} Axis`>;

interface Axis
{
    Key_of_Axis: Axis_Key_Annotation;
    Axis_Values: Values;
};

export let Get_Axis_Key_and_Values = (Axis_Dimension: Axis_Dimension): Axis =>
{

    let [Axis_Values] = useFetch_Array_of_Values(Axis_Dimension);

    let Key_of_Axis = Object.keys(Axis_Values)[0] as Axis_Key_Annotation;

    Axis_Values = Determine_if_Data_Needs_to_be_Sliced(Axis_Values[Key_of_Axis]) as Values;

    return  {Key_of_Axis, Axis_Values}
};