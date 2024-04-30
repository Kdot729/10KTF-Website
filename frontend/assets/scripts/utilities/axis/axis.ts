import { useFetch_Array_of_Values } from "../../hooks/fetch";
import { Axis_Literals, Index_Signature_XY_Dictionary, XY_Literals } from "../../type_aliases/api/api";

export let Get_Axis_Key_and_Values = <Dict extends Index_Signature_XY_Dictionary, XY extends XY_Literals>(Axis: Axis_Literals): {Key_of_Axis: XY; Axis_Values: Dict} =>
{
    const [Axis_Values] = useFetch_Array_of_Values(Axis) as Dict[];
    const Key_of_Axis = Object.keys(Axis_Values)[0] as XY;

    return  {Key_of_Axis, Axis_Values}
};