import { useFetch_Array_of_Values } from "../../../custom_hooks/custom_hook";
import { Get_Axis_Key_and_Values } from "./axis";
import { Slicing_Coordinates } from "./slicing_coordinates";
import { Possible_Stacked_Bar_Dictionary_Keys } from "../../../type_annotations/graph/bar";

type Stacked_Bars_Skipped_Keys = Possible_Stacked_Bar_Dictionary_Keys | "Day of Week Name" | "Numbered Day"

export let Get_Info_for_Stacked_Bars = () =>
{
    let Data_for_Coordinates = Slicing_Coordinates();
    let [Ordinal_Domain] = useFetch_Array_of_Values("Ordinal Domain");
    let [Skip_Key] = useFetch_Array_of_Values("Skip Key") as Stacked_Bars_Skipped_Keys[][];
    console.log("🚀 ~ Skip_Key:", [Skip_Key]);

    let { Key_of_Axis } = Get_Axis_Key_and_Values("X Axis");

    return { Data_for_Coordinates, Ordinal_Domain, Skip_Key, Key_of_Axis };
};