import { Slicing_if_Necessary } from "../data";
import { useFetch_Array_of_Values } from "../../hooks/fetch";
import { Axis_Dimension_Alias } from "../../type_aliases/api/axis";

export let Get_Axis_Key_and_Values = <Available_Keys>(Axis_Dimension: Axis_Dimension_Alias) =>
{
    //Note As any will get rid of the errors
    let [Axis_Values] = useFetch_Array_of_Values(Axis_Dimension) as any;
    let Key_of_Axis = Object.keys(Axis_Values)[0] as Available_Keys;

    Axis_Values = Slicing_if_Necessary(Axis_Values[Key_of_Axis]);

    return  {Key_of_Axis, Axis_Values}
};