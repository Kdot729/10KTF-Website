import { Slicing_if_Necessary } from "../data";
import { useFetch_Array_of_Values } from "../../hooks/fetch";
import { Axis_Literals, Index_Signature_XY_Dictionary, XY_Literals } from "../../type_aliases/api/api";

export let Get_Axis_Key_and_Values = <Dict extends Index_Signature_XY_Dictionary, Which_Axis extends XY_Literals>(Axis: Axis_Literals) =>
{
    const [Axis_Values] = useFetch_Array_of_Values(Axis) as Dict[];
    const Key_of_Axis = Object.keys(Axis_Values)[0] as Which_Axis;
    const Sliced_Values = Slicing_if_Necessary(Axis_Values[Key_of_Axis]);

    return  {Key_of_Axis, Sliced_Values}
};