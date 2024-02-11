import { useFetch_Array_of_Values } from "../../../custom_hooks/custom_hook";

export let Slicing_Coordinates = (): any[] =>
{
    let [Stacked_Bar_Data] = useFetch_Array_of_Values("Data to Create Coordinates");

    return Stacked_Bar_Data.slice(0, 20);
};