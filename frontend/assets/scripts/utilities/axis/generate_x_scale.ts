import { ScaleBand, scaleBand, ScaleTime, scaleTime } from "d3";
import { Graph_Classification_Alias } from "../../type_aliases/categories";
import { Get_Axis_Key_and_Values } from "./axis";
import { Stacked_Rectangle_X_Dictionary, Stacked_Rectangle_X_Literals } from "../../type_aliases/api/stacked_rectangles";
import { Month_Year } from "../../type_aliases/date";
import { Slicing_if_Necessary } from "../data";
import { X_Scale_Band } from "../../type_aliases/api/api";

//Note -100 because the sidebar is 100p
const SVG_Width = innerWidth - 100;

export let Generate_Scale_Band_X_Axis = (Graph_Classification: Graph_Classification_Alias): ScaleBand<X_Scale_Band> =>
{
    let {Key_of_Axis, Axis_Values} = Get_Axis_Key_and_Values<Stacked_Rectangle_X_Dictionary, Stacked_Rectangle_X_Literals>("X Axis");
    const Sliced_Values = Slicing_if_Necessary<X_Scale_Band[]>(Axis_Values[Key_of_Axis]);

    let Scale_Band = scaleBand()
                    .domain(Sliced_Values ?? [""])
                    .range([0, SVG_Width])
                    .paddingInner(0.01);
    switch (Graph_Classification)
    {
        case "transactions":
        case "volume":
            return Scale_Band
                    .paddingInner(0.03)
                    .align(0.5);
    };

    return Scale_Band;
};    

export let Generate_Scale_Time_X_Axis = (): ScaleTime<number, number, never> => 
{
    return scaleTime()
            .domain([new Date("2021-10-08T00:00"), new Date()])
            .range([0, SVG_Width])
};