import { useFetch_Array_of_Values, useFetch_Data } from "../../../custom_hooks/custom_hook";
import { scaleOrdinal, stack, ScaleOrdinal, interpolatePuBu } from "d3";
import { Hex_Color } from "../../../type_annotations/override_css/color";
import { Get_Graph_Context } from "../../../custom_hooks/graph_context";
import { Determine_X_Axis_Variable} from "./generate_x_axis";
import { Determine_if_Data_Needs_to_be_Sliced } from "../../../data/data_functions";
import { Data_Format_of_Monthly_Volume, Data_Format_of_Transactions_Bar } from "../../../type_annotations/graph/bar";
import { Tooltip_Info } from "../../../custom_hooks/tooltip_context";
import { Plot_Coordinates } from "./plot_coordinates";

export function Create_Stacked_Bar(): JSX.Element
{
    let [Stacked_Bar_Data] = useFetch_Array_of_Values("Data to Create Coordinates");
    let { Type, Function_of_X_Axis, Function_of_Y_Axis } = Get_Graph_Context();

    let First_X_Tick = Function_of_X_Axis.domain()[0];
    //Note Minus 50 because of the sidebar
    let Shift_Right = innerWidth - (innerWidth - 50 - Function_of_X_Axis(First_X_Tick));

    let Month_Year_Bars = [];

    let Create_Bars_for_Weekdays = (Data, Month_Year): JSX.Element[] => 
    {

        //Note The lowest tick value is the last element because the array is descending
        //Note If value is "falsy" which is when we're still requesting the data then use 0
        let Minimum_Y_Tick_Value = Function_of_Y_Axis.domain().slice(-1)[0] || 0;
    
        //Important D3 renders top-down. So's that why we're passing the y tick value that's at the "Minimum_Y_Tick_Value"
        let Current_Y_Coordinate = Function_of_Y_Axis(Minimum_Y_Tick_Value) || 0;
        let Weekday_Bars = [];
    
        for (const Weekday in Data)
        {
    
            let Cumulative_ETH = Data[Weekday]["Cumulative ETH"];
            let Non_Cumulative_ETH = Data[Weekday]["Non Cumulative ETH"];
    
            //TODO This looks like the correct formula. Make sure though
            let Bar_Height = (Function_of_Y_Axis(Minimum_Y_Tick_Value) - Function_of_Y_Axis(Non_Cumulative_ETH)) || 0;
            Current_Y_Coordinate -= Bar_Height;
    
            let Data_to_Pass_to_Provider =  {
                                                "Month_Year": Month_Year, 
                                                "Day_of_Week": Weekday,
                                                "Day_of_Week_Value": Non_Cumulative_ETH,

                                                //Note Go 50 by subtracting innerWidth - 50 (sidebar width) - starting x coordinate of bar
                                                X_Coordinate: Function_of_X_Axis(Month_Year) + Shift_Right || 0,
                                                Y_Coordinate: Current_Y_Coordinate,
                                                Width: Function_of_X_Axis.bandwidth(),
                                                Height: Bar_Height
                                            };
    
            {/*TODO Need to create an interface for Data_to_Pass_to_Provider for bar graph */}
            Weekday_Bars.push(
                                <Tooltip_Info.Provider key={Weekday} value={ Data_to_Pass_to_Provider as any }>
                                    <Plot_Coordinates></Plot_Coordinates>
                                </Tooltip_Info.Provider>
                            )
            // console.log(`${JSON.stringify(Data[Weekday], null, 1)}`);
        }
    
        return Weekday_Bars;
    };

    for (const Month_Year in Stacked_Bar_Data)
    {
        Month_Year_Bars.push(
                            <g key={Month_Year} id={Month_Year}>
                                { Create_Bars_for_Weekdays(Stacked_Bar_Data[Month_Year], Month_Year) }
                            </g>
                            );
    };
    //Important Reversing the arry because we want to change the rendering ordering of the bars because svg doesn't have a "z-index"
    //Note This allow us to have the hover effect to the right of the bar
    //Note Monday bar gets rendered first, meaning it gets overlapped by everything
    //Note Sunday bar gets rendered last, meaning it will overlap everything
    return <g className="Stacked-Bars">{Month_Year_Bars.reverse()}</g>;
};
