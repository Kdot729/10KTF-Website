import { Slicing_if_Necessary } from "../data";
import { useFetch_Array_of_Values } from "../../hooks/fetch";
import { All_Axis_Keys, Axis_Literals } from "../../type_aliases/api/api";
import { All_Axises } from "../../type_aliases/api/api";

export let Get_Axis_Key_and_Values = (Axis_Dimension: Axis_Literals) =>
{
    let [Axis_Values] = useFetch_Array_of_Values<All_Axises>(Axis_Dimension);
    let Key_of_Axis = Object.keys(Axis_Values)[0] as All_Axis_Keys;

    Axis_Values = Slicing_if_Necessary(Axis_Values[Key_of_Axis]);

    return  {Key_of_Axis, Axis_Values}
};