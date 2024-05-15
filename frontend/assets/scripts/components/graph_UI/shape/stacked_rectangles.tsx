import { Determine_Color_Scale } from "../../../utilities/color_scale";
import { ScaleBand } from "d3";
import { useGrid } from "../../../hooks/hover_effects";
import { useFetch_Array_of_Values } from "../../../hooks/fetch";
import { All_Ordinal_Domain } from "../../../type_aliases/api/api";
import { Get_Axis_Key_and_Values } from "../../../utilities/axis/axis";
import { Slicing_if_Necessary } from "../../../utilities/data";
import { Skipped_Stacked_Rectangles_Key, Stacked_Rectangle_X_Dictionary, Stacked_Rectangle_X_Literals, Stacked_Rectangles_Coordinate_Literals, Stacked_Rectangles_Coordinates_Data, Stacked_Rectangles_Skipped_Keys, } from "../../../type_aliases/api/stacked_rectangles";
import { Array_Includes } from "../../../type_aliases/generic";
import { Undefined_Context, Use_Context } from "../../../hooks/context/context";
import { Month_Year_Format } from "../../../type_aliases/date";
import { Scale_Linear_Y_Axis_Alias } from "../axis/y_axis/scale_linear_y_axis";
import { Undefined_Context_Alias } from "../../../type_aliases/context";

type Stacked_Bar_X_Axis = "Month Year" | "Address";
interface Stacked_Bars_Parameters
{
    Data: any;
    X_Axis_Key: Stacked_Bar_X_Axis;
};

export function Stacked_Rectangles(): JSX.Element
{
    let [{Display_Grid, Hide_Grid}] = useGrid(false);
    let [Stacked_Rectangle_Data] = useFetch_Array_of_Values<Stacked_Rectangles_Coordinates_Data[]>("Data to Create Coordinates");
    const [Ordinal_Domain] = useFetch_Array_of_Values<All_Ordinal_Domain>("Ordinal Domain");
    const [Skip_Key] = useFetch_Array_of_Values<Stacked_Rectangles_Skipped_Keys>("Skip Key");
    const {Key_of_Axis} = Get_Axis_Key_and_Values<Stacked_Rectangle_X_Dictionary, Stacked_Rectangle_X_Literals>("X Axis");

    //Important Reversing the array because we want to change the rendering ordering of the bars since svg doesn't have a "z-index"
    //Note This allow us to have the hover effect to the right of the bar
    //Note Monday bar gets rendered first, meaning it gets overlapped by everything
    //Note Sunday bar gets rendered last, meaning it will overlap everything
    Stacked_Rectangle_Data = Slicing_if_Necessary<Stacked_Rectangles_Coordinates_Data[]>(Stacked_Rectangle_Data);
    Stacked_Rectangle_Data = Stacked_Rectangle_Data.reverse()

    const {Graph_Classification, Function_of_X_Axis, Function_of_Y_Axis, Shift_to_the_Right} = Use_Context<Undefined_Context_Alias, Scale_Linear_Y_Axis_Alias & {Shift_to_the_Right: number, Function_of_X_Axis: ScaleBand<Month_Year_Format | string>}>(Undefined_Context)
    const Minimum_Y_Tick_Value = Function_of_Y_Axis.domain().slice(-1)[0] || 0;
    
    //Important D3 renders top-down. So's that why we're passing the y tick value that's at the "Minimum_Y_Tick_Value"
    const Starting_Y_Coordinate = Function_of_Y_Axis(Minimum_Y_Tick_Value);

    const Stacked_Rectangles = Stacked_Rectangle_Data.map(
        (Each_Rectangle: Stacked_Rectangles_Coordinates_Data, index: number): JSX.Element =>
        {
            let Current_Y_Coordinate: number = Starting_Y_Coordinate || 0;
            const Color_Scale = Determine_Color_Scale(Graph_Classification, Ordinal_Domain);

            const X_Coordinate: number = Function_of_X_Axis(Each_Rectangle[Key_of_Axis] as string);
            const Shifted_Right_X_Coordinate: number = X_Coordinate + Shift_to_the_Right || 0;
            
            const Rectangle = Object.entries(Each_Rectangle).map(
            (Coordinate_Tuple: [Key: Stacked_Rectangles_Coordinate_Literals, Value: number]) =>
            {
                const [Coordinate_Key, Coordinate_Value] = Coordinate_Tuple;

                if (!Array_Includes(Skipped_Stacked_Rectangles_Key, Coordinate_Key))
                {
                    var Key_for_Color_Palette: unknown;
                    var Bar_Height: number;
                    switch (Graph_Classification)
                    {
                        case "heatmap":
                            //Note Grabbing the second index because the first index will result in a height of 0
                            const Number_for_Bar_Height: number = Function_of_Y_Axis.domain()[1] || 0;
                            Bar_Height = Function_of_Y_Axis(Number_for_Bar_Height) || 0;
                            Key_for_Color_Palette = Coordinate_Value;
                            break;
                        default:
                            Bar_Height = Starting_Y_Coordinate - Function_of_Y_Axis(Coordinate_Value) || 0;
                            Key_for_Color_Palette = Coordinate_Key;
                            break;
                    };
                
                    Current_Y_Coordinate -= Bar_Height;
    
                    const Element_Key = `${Coordinate_Key}-${Coordinate_Value}`;

                    //Note Have to type assert "Key_for_Color_Palette" as never because in heatmap it's a number and the default it's a string. Itersection of string and number isn't possible, so it's never
                    const Fill_Rectangle = Color_Scale(Key_for_Color_Palette as never) as string;

                    return  (
                                <rect x={Shifted_Right_X_Coordinate} y={Current_Y_Coordinate} key={Element_Key}
                                    width={Function_of_X_Axis.bandwidth()} height={Bar_Height} 
                                    fill={Fill_Rectangle}
                                    onMouseEnter={Display_Grid}
                                    onMouseLeave={Hide_Grid}>
                                </rect> 
                            )
                }}
                )
            
            return <g key={index}>{Rectangle}</g>;
        });

    const Class_Name = `${Graph_Classification}-stacked-bars`;
    return <g className={Class_Name}>{Stacked_Rectangles}</g>;
};
