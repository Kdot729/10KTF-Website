import { useFetch_Array_of_Values } from "../../../hooks/fetch";
import { Index_Signature_Scatter } from "../../../type_aliases/api/nonstacked_rectangles";
import { ScaleBand, ScaleLinear, ScaleSequential, ScaleTime } from "d3";
import { useGrid } from "../../../hooks/hover_effects";
import { Determine_Color_Scale } from "../../../utilities/color_scale";
import { Sequential_Scale } from "../../../type_aliases/api/api";
import { Undefined_Context, Use_Context } from "../../../hooks/context/context";
import { Context } from "react";
import { Month_Year_Format } from "../../../type_aliases/date";
import { Scale_Linear_Y_Axis_Alias } from "../axis/y_axis/scale_linear_y_axis";

export let Nonstacked_Rectangles = (): JSX.Element =>
{
    let [{Display_Grid, Hide_Grid}] = useGrid(false);

    const {Graph_Classification, Function_of_X_Axis, Function_of_Y_Axis, Shift_to_the_Right} = Use_Context<Context<undefined>, Scale_Linear_Y_Axis_Alias & {Shift_to_the_Right: number, Function_of_X_Axis: ScaleTime<number, number, never>}>(Undefined_Context)

    const [Non_Stacked_Rectangle_Data] = useFetch_Array_of_Values<Index_Signature_Scatter[]>("Data to Create Coordinates");
    const [Ordinal_Domain] = useFetch_Array_of_Values<Sequential_Scale>("Ordinal Domain");

    const Color_Scale = Determine_Color_Scale(Graph_Classification, Ordinal_Domain) as ScaleSequential<string, never>;

    const Non_Stacked_Rectangles = Non_Stacked_Rectangle_Data.map(
        (Each_Rectangle: Index_Signature_Scatter, index: number): JSX.Element => 
            {

                const Key_for_Color_Palette: number = Each_Rectangle["ETH"];
                const Date_Object = new Date(Each_Rectangle["Date"]);  
                
                //Note If falsey, use 0 as default
                const X_Coordinate = Function_of_X_Axis(Date_Object) + Shift_to_the_Right|| 0;
                const Y_Coordinate = Function_of_Y_Axis(Each_Rectangle["ETH"]) || 0;
                
                return  (
                        <g key={index}>
                            <rect x={X_Coordinate} y={Y_Coordinate}
                                width={5} height={5} 
                                fill={Color_Scale(Key_for_Color_Palette)}
                                onMouseEnter={Display_Grid}
                                onMouseLeave={Hide_Grid}>
                            </rect> 
                        </g>
                        );  
            });
            
    return <g id="coordinates-container">{Non_Stacked_Rectangles}</g>;
};
