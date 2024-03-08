import { Get_Axis_Context } from "../../../custom_hooks/graph_context";
import { Tooltip_Info } from "../../../custom_hooks/tooltip_context";
import { Plot_Rectangles } from "./plot_rectangles";
import { Get_Minimum_Tick } from "../superclass/get_minimum_tick";
import { Get_Info_for_Stacked_Bars } from "../superclass/stacked_rectangles_info";
import { Stacked_Bars_Parameters, Possible_Stacked_Bar_Dictionary_Keys } from "../../../type_aliases/graph/bar";
import { Full_Day_of_Week } from "../../../type_aliases/date";
import { ScaleBand, ScaleLinear } from "d3";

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
    let { Data_for_Coordinates, Ordinal_Domain, Skip_Key, Key_of_Axis } = Get_Info_for_Stacked_Bars();
    let { Graph_Classification, Function_of_X_Axis, Function_of_Y_Axis, Shift_to_the_Right } = Get_Axis_Context<ScaleBand<string>, ScaleLinear<number, number, never>>();

    let Minimum_Y_Tick_Value = Get_Minimum_Tick(Function_of_Y_Axis);
    
    let Stacked_Bars: JSX.Element[] = [];

    let Bars_in_Stacked_Bar = ({Data, X_Axis_Key}: Stacked_Bars_Parameters): JSX.Element[] => 
    {
        //Important D3 renders top-down. So's that why we're passing the y tick value that's at the "Minimum_Y_Tick_Value"
        let Y_Coordinate: number = Function_of_Y_Axis(Minimum_Y_Tick_Value) || 0;
        let Individual_Bars: JSX.Element[] = [];
        let Dictionary_Key: Possible_Stacked_Bar_Dictionary_Keys;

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
        
                let Data_to_Pass_to_Provider =  {
                                                    X_Axis_Key, Key_for_Color_Palette,
                                                    X_Coordinate,Y_Coordinate,
                                                    Width: Function_of_X_Axis.bandwidth() as number,
                                                    Height: Bar_Height,
                                                    Ordinal_Domain, Graph_Classification
                                                };
        
                {/*TODO Need to create an interface for Data_to_Pass_to_Provider for bar graph */}
                Individual_Bars.push(
                                        <Tooltip_Info.Provider key={Dictionary_Key} value={ Data_to_Pass_to_Provider as any }>
                                            <Plot_Rectangles></Plot_Rectangles>
                                        </Tooltip_Info.Provider>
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
