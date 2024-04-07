import { Slicing_if_Necessary } from "../data";
import { useFetch_Array_of_Values } from "../../hooks/fetch";
import { Axis_Dimension_Alias } from "../../type_aliases/api/axis";
import { All_Axises, Axis_Values_Alias } from "../../type_aliases/api/api";

export let Get_Axis_Key_and_Values = <Available_Keys>(Axis_Dimension: Axis_Dimension_Alias) =>
{
    let [Axis_Values] = useFetch_Array_of_Values<All_Axises>(Axis_Dimension);
    let Key_of_Axis = Object.keys(Axis_Values)[0] as Available_Keys;

    Axis_Values = Slicing_if_Necessary(Axis_Values[Key_of_Axis]) as Axis_Values_Alias;

    return  {Key_of_Axis, Axis_Values}
};