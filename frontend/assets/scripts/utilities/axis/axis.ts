import { Slicing_if_Necessary } from "../data";
import { useFetch_Array_of_Values } from "../../hooks/fetch";
import { All_Axis_Keys, Axis_Literals } from "../../type_aliases/api/api";
import { All_Axises } from "../../type_aliases/api/api";
import { Getting_Value_of_Type_Alias } from "../../type_aliases/generic";

export let Get_Axis_Key_and_Values = <Dict>(Axis: Axis_Literals) =>
{
    const [Axis_Values] = useFetch_Array_of_Values<Dict>(Axis);
    const Key_of_Axis = Object.keys(Axis_Values)[0] as keyof Dict;
    const Sliced_Values = Slicing_if_Necessary<Getting_Value_of_Type_Alias<Dict>>(Axis_Values[Key_of_Axis]);

    return  {Key_of_Axis, Sliced_Values}
};