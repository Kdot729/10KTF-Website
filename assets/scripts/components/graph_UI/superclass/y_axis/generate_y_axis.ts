import { useFetch_Array_of_Values } from "../../../../custom_hooks/custom_hook";
import { scaleLinear, ScaleLinear } from "d3";
import { Determine_if_Data_Needs_to_be_Sliced } from "../../../../data/data_functions";

// function Get_Upper_Bound_of_Y_Axis()
// {
    //Note This only applies to your monitor
    //Note If the zoom level is at 100% which is an innerHeight of 1441 on your monitor, return 192
    //Note If the zoom level is at 150% which is an innerHeight of 960 on your monitor, return 123.5
    //TODO Need to make the screen resize dynamically
    // case 1441:
    //     return 192;
    // case 960:
    //     return 123.5;

    //TODO This formula seems to work, but need to look more in depth
    //Note Got formula by 192-123.5 = 68.5
    //Note Got formula by 1441-960 = 481
    //Note Got formula by 68.5/481 = 0.1424
    //Note Substracting 13.1984 to move the bars up. Found out by testing

//     return (innerHeight * 0.1424) - 13.1984
// };

export function Generate_Function_of_Y_Axis_for_Bar(): ScaleLinear<number, number, never>
{

    let Upper_Bound = (innerHeight * 0.1424) - 6.1984;

    let [Y_Axis_Values] = useFetch_Array_of_Values("Y Axis");

    let Key_of_X_Axis = Object.keys(Y_Axis_Values)[0];
    Y_Axis_Values = Determine_if_Data_Needs_to_be_Sliced(Y_Axis_Values[Key_of_X_Axis]);
    
    return scaleLinear()

            //Note Added an array with 0 for when we're still waiting for the data
            .domain(Y_Axis_Values ?? [0])

            //Note Range equation is y = -2.47x + 865.5168 when innerHeight is 960 (zoom level 150%), max range is 123.5056
            //Note Range equation is y = -3.84x + 1344 when innerHeight is 1441 (zoom level 100%), max range is 192
            //Note Range equation is y = -7.91112x + 2779.392 when innerHeight is 2881 (zoom level 50%), max range is 397.056
            //Note The equation will differentiate when the innerHeights changes
            .range([0, Upper_Bound]);
};
