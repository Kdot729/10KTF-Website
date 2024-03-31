import { useFetch_Array_of_Values } from "../../../hooks/custom_hook";
import { Get_Axis_Key_and_Values } from "../../../utilities/axis/axis";
import { Exclude_Scatter_Skip } from "../../../type_aliases/graph/api";
import { Determine_if_Data_Needs_to_be_Sliced } from "../../../utilities/data_functions";

export let Get_Info_for_Stacked_Bars = () =>
{
    let [Stacked_Bar_Data] = useFetch_Array_of_Values("Data to Create Coordinates");
    let Data_for_Coordinates = Determine_if_Data_Needs_to_be_Sliced(Stacked_Bar_Data);
    let [Ordinal_Domain] = useFetch_Array_of_Values("Ordinal Domain");
    let [Skip_Key] = useFetch_Array_of_Values<Exclude_Scatter_Skip>("Skip Key");
    let {Key_of_Axis} = Get_Axis_Key_and_Values("X Axis");

    return {Data_for_Coordinates, Ordinal_Domain, Skip_Key, Key_of_Axis};
};