import { Slicing_if_Necessary } from "../data";
import { useFetch_Array_of_Values } from "../../hooks/fetch";
import { Axis_Literals, Index_Signature_XY_Dictionary, XY_Literals } from "../../type_aliases/api/api";
import { Stacked_Rectangles_Coordinates_Data } from "../../type_aliases/api/stacked_rectangles";

export let Get_Axis_Key_and_Values = <Dict extends Index_Signature_XY_Dictionary, XY extends XY_Literals>(Axis: Axis_Literals): {Key_of_Axis: XY; Sliced_Values: (string | number | Stacked_Rectangles_Coordinates_Data)[]} =>
{
    const [Axis_Values] = useFetch_Array_of_Values(Axis) as Dict[];
    const Key_of_Axis = Object.keys(Axis_Values)[0] as XY;
    const Sliced_Values = Slicing_if_Necessary(Axis_Values[Key_of_Axis]);

    return  {Key_of_Axis, Sliced_Values}
};