import { Get_Axis_Context } from "../../../hooks/context/graph_context";
import { Determine_Color_Scale } from "../../../utilities/color_scale";
import { Stacked_Bars_Parameters, Possible_Stacked_Bar_Dictionary_Keys } from "../../../type_aliases/api/bar";
import { Full_Day_of_Week } from "../../../type_aliases/date";
import { ScaleBand, ScaleLinear } from "d3";
import { useGrid } from "../../../hooks/hover_effects";
import { useFetch_Array_of_Values } from "../../../hooks/fetch";
import { Coordinates_Data, Exclude_Scatter_Skip } from "../../../type_aliases/api/api";
import { Get_Axis_Key_and_Values } from "../../../utilities/axis/axis";
import { Slicing_if_Necessary } from "../../../utilities/data";

type Color_Palette = Extract<Possible_Stacked_Bar_Dictionary_Keys, "Sold" | "Bought" | Full_Day_of_Week> | number; 
type Color_Palette_Without_Number = Exclude<Possible_Stacked_Bar_Dictionary_Keys, "Month Year" | "Total Month Sum" | "Total Transactions" |"Address">;

type Stacked_Bar_X_Axis = "Month Year" | "Address";
interface Stacked_Bars_Parameters
{
    Data: any;
    X_Axis_Key: Stacked_Bar_X_Axis;
};

export function Stacked_Rectangles(): JSX.Element
{
    let [Stacked_Bar_Data] = useFetch_Array_of_Values<Coordinates_Data>("Data to Create Coordinates");
    let [Ordinal_Domain] = useFetch_Array_of_Values("Ordinal Domain");
    let [Skip_Key] = useFetch_Array_of_Values<Exclude_Scatter_Skip>("Skip Key");
    let {Key_of_Axis} = Get_Axis_Key_and_Values("X Axis");
    
    let Data_for_Coordinates = Slicing_if_Necessary(Stacked_Bar_Data);
    let {Graph_Classification, Function_of_X_Axis, Function_of_Y_Axis, Shift_to_the_Right} = Get_Axis_Context<ScaleBand<string>, ScaleLinear<number, number, never>>();

    let Minimum_Y_Tick_Value = Function_of_Y_Axis.domain().slice(-1)[0] || 0;
    
    let Stacked_Bars: JSX.Element[] = [];

    let Bars_in_Stacked_Bar = ({Data, X_Axis_Key}: any): JSX.Element[] => 
    {
        let [{Display_Grid, Hide_Grid}, Boolean_of_Display] = useGrid(false);
        //Important D3 renders top-down. So's that why we're passing the y tick value that's at the "Minimum_Y_Tick_Value"
        let Y_Coordinate: number = Function_of_Y_Axis(Minimum_Y_Tick_Value) || 0;
        let Individual_Bars: JSX.Element[] = [];
        let Dictionary_Key: any;
        let Color_Scale = Determine_Color_Scale(Graph_Classification, Ordinal_Domain);
        for (Dictionary_Key in Data)
        {

            if (!Skip_Key.includes(Dictionary_Key))
            {
                var Key_for_Color_Palette: Color_Palette;
                var Bar_Height: number;
                let X_Coordinate: number = Function_of_X_Axis(X_Axis_Key) + Shift_to_the_Right || 0;

                switch (Graph_Classification)
                {
                    case "heatmap":
                        //Note Grabbing the second index because the first index will result in a height of 0
                        let Number_for_Bar_Height: number = Function_of_Y_Axis.domain()[1] || 0;
                        Bar_Height = Function_of_Y_Axis(Number_for_Bar_Height) || 0;
                        Key_for_Color_Palette = Data[Dictionary_Key] as any as number;
                        break;
                    default:
                        Bar_Height = (Function_of_Y_Axis(Minimum_Y_Tick_Value) - Function_of_Y_Axis(Data[Dictionary_Key])) || 0;
                        Key_for_Color_Palette = Dictionary_Key as Color_Palette_Without_Number;
                        break;
                };

                Y_Coordinate -= Bar_Height;

                let Unique_Key = `${Dictionary_Key}-${Data[Dictionary_Key]}`;

                Individual_Bars.push(
                                        <rect x={X_Coordinate} y={Y_Coordinate} key={Unique_Key}
                                            width={Function_of_X_Axis.bandwidth()} height={Bar_Height} 
                                            fill={Color_Scale(Key_for_Color_Palette)}
                                            onMouseEnter={ Display_Grid }
                                            onMouseLeave={Hide_Grid}>
                                        </rect> 
                                    );
            };

        };
    
        return Individual_Bars;
    };

    for (const index in Data_for_Coordinates)
    {
        Stacked_Bars.push(
                            <g key={index} id={Data_for_Coordinates[index][Key_of_Axis]}>
                                <Bars_in_Stacked_Bar Data={Data_for_Coordinates[index]} X_Axis_Key={Data_for_Coordinates[index][Key_of_Axis]} />
                            </g>
                            );
    };

    //Important Reversing the array because we want to change the rendering ordering of the bars since svg doesn't have a "z-index"
    //Note This allow us to have the hover effect to the right of the bar
    //Note Monday bar gets rendered first, meaning it gets overlapped by everything
    //Note Sunday bar gets rendered last, meaning it will overlap everything
    let Class_Name = `${Graph_Classification}-stacked-bars`
    return <g className={Class_Name}>{Stacked_Bars.reverse()}</g>;
};
