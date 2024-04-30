import { scaleLinear, ScaleLinear } from "d3";
import { Get_Axis_Key_and_Values } from "./axis";
import { Y_Dictionary, Y_Literals } from "../../type_aliases/api/api";
import { Slicing_if_Necessary } from "../data";
import { Y_Tuple } from "../../type_aliases/generic";
import { Typeof_Heatmap_Y_Axis } from "../../type_aliases/api/stacked_rectangles";

export function Generate_Scale_Linear_Y_Axis(): ScaleLinear<number, number, never>
{
    let Upper_Bound = (innerHeight * 0.1424) - 6.1984;
    let {Key_of_Axis, Axis_Values} = Get_Axis_Key_and_Values<Y_Dictionary, Y_Literals>("Y Axis");
    const Sliced_Values = Slicing_if_Necessary<Y_Tuple | Typeof_Heatmap_Y_Axis>(Axis_Values[Key_of_Axis]);

    return scaleLinear()

            //Note Added an array with 0 for when we're still waiting for the data
            .domain(Sliced_Values ?? [0])

            //Note Range equation is y = -2.47x + 865.5168 when innerHeight is 960 (zoom level 150%), max range is 123.5056
            //Note Range equation is y = -3.84x + 1344 when innerHeight is 1441 (zoom level 100%), max range is 192
            //Note Range equation is y = -7.91112x + 2779.392 when innerHeight is 2881 (zoom level 50%), max range is 397.056
            //Note The equation will differentiate when the innerHeights changes
            .range([0, Upper_Bound]);
};
