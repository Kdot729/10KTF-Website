// import { useFetch_Array_of_Values } from "../hooks/fetch";
// import { All_Ordinal_Domain } from "../type_aliases/api/api";
// import { Stacked_Rectangles_Coordinates_Data, Stacked_Rectangles_Skipped_Keys } from "../type_aliases/api/stacked_rectangles";
// import { Get_Axis_Key_and_Values } from "./axis/axis";
// import { Slicing_if_Necessary } from "./data";

// export let Get_Info_for_Stacked_Bars = () =>
// {
//     let [Stacked_Bar_Data] = useFetch_Array_of_Values<Stacked_Rectangles_Coordinates_Data[][]>("Data to Create Coordinates");
//     let Data_for_Coordinates = Slicing_if_Necessary(Stacked_Bar_Data);
//     let [Ordinal_Domain] = useFetch_Array_of_Values<All_Ordinal_Domain[]>("Ordinal Domain");
//     let [Skip_Key] = useFetch_Array_of_Values<Stacked_Rectangles_Skipped_Keys>("Skip Key");
//     let {Key_of_Axis} = Get_Axis_Key_and_Values("X Axis");

//     return {Data_for_Coordinates, Ordinal_Domain, Skip_Key, Key_of_Axis};
// };