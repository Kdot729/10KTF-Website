import { useFetch_Array_of_Values, useFetch_Data } from "../../../custom_hooks/custom_hook";
import { scaleOrdinal, stack, ScaleOrdinal, interpolatePuBu } from "d3";
import { Hex_Color } from "../../../type_annotations/override_css/color";
import { Get_Graph_Context } from "../../../custom_hooks/graph_context";
import { Determine_Number_to_Subtract_from_Y_Parameter_of_Translate } from "./generate_y_axis";
import { Determine_X_Axis_Variable} from "./generate_x_axis";
import { Determine_if_Data_Needs_to_be_Sliced } from "../../../data/data_functions";
import { Data_Format_of_Monthly_Volume, Data_Format_of_Transactions_Bar } from "../../../type_annotations/graph/bar";
import { Tooltip_Info } from "../../../custom_hooks/tooltip_context";
import { Plot_Coordinates } from "./plot_coordinates";

export function Create_Stacked_Bar(): JSX.Element
{
    let { Type, Function_of_X_Axis, Function_of_Y_Axis } = Get_Graph_Context();
    let [Stacked_Bar_Data] = useFetch_Array_of_Values("Data to Create Coordinates");

    //Note The highest tick is the 0th index because we reverse the array in python
    let Highest_Y_Tick = Function_of_Y_Axis.ticks()[0] 

    let Create_Bars_for_Weekdays = (Data, Month_Year): JSX.Element[] => 
    {

        let Weekday_Bars = []
        for (const Weekday in Data)
        {
            let Cumulative_ETH = Data[Weekday]["Cumulative ETH"]
            let Non_Cumulative_ETH = Data[Weekday]["Non Cumulative ETH"]

        // //Important D3 Render top-down. So the "starting" coordinate will be higher than the "ending" coordinate
        // //Note If value is "falsy" then use 0
        let Starting_Y_Coordinate = Function_of_Y_Axis(Non_Cumulative_ETH);

        
        let Ending_Y_Coordinate = Function_of_Y_Axis(Cumulative_ETH);
        
        let Y_Position = Ending_Y_Coordinate - Determine_Number_to_Subtract_from_Y_Parameter_of_Translate(Type);
        let Height_of_Bar = Starting_Y_Coordinate - Ending_Y_Coordinate || 0;
        
        let Data_to_Pass_to_Provider =  {
                                            "Month_Year": Month_Year, 
                                            "Day_of_Week": Weekday,
                                            "Day_of_Week Value": Non_Cumulative_ETH,
                                            X_Coordinate: Function_of_X_Axis(Month_Year) || 0,
                                            Y_Coordinate: Y_Position || 0,
                                            Width: Function_of_X_Axis.bandwidth(),
                                            Height: Height_of_Bar
                                        };
                                        
    {/*TODO Need to create an interface for Data_to_Pass_to_Provider for bar graph */}
            Weekday_Bars.push(<Tooltip_Info.Provider value={ Data_to_Pass_to_Provider as any }>
                                                    <Plot_Coordinates></Plot_Coordinates>
                                                    </Tooltip_Info.Provider>)

            // Weekday_Bars.push(<rect key={Weekday} id={Weekday}></rect>)
            // console.log(`${JSON.stringify(Data[Weekday], null, 1)}`);
        }
        return Weekday_Bars
    };
    
    let Month_Year_Bars = []

    for (const Month_Year in Stacked_Bar_Data)
    {

        Month_Year_Bars.push(
                            <g key={Month_Year} id={Month_Year}>
                                { Create_Bars_for_Weekdays(Stacked_Bar_Data[Month_Year], Month_Year) }
                            </g>
                            )
    }

    return <g className="Stacked-Bars">{Month_Year_Bars}</g>

}

// let Weekday_Bars = {}
// for (const Month_Year in Stacked_Bar_Data)
// {
//     for (const Weekday in Stacked_Bar_Data[Month_Year])
//     {

//         let Cumulative_ETH = Stacked_Bar_Data[Month_Year][Weekday]["Cumulative ETH"]
        
//         let Non_Cumulative_ETH = Stacked_Bar_Data[Month_Year][Weekday]["Non Cumulative ETH"]

//         // //Important D3 Render top-down. So the "starting" coordinate will be higher than the "ending" coordinate
//         // //Note If value is "falsy" then use 0
//         let Starting_Y_Coordinate = Function_of_Y_Axis(Non_Cumulative_ETH);

        
//         let Ending_Y_Coordinate = Function_of_Y_Axis(Cumulative_ETH);
        
//         // console.log("🚀 ~ file: bar_coordinates.tsx", Starting_Y_Coordinate, Ending_Y_Coordinate);
//         let Y_Position = Ending_Y_Coordinate - Determine_Number_to_Subtract_from_Y_Parameter_of_Translate(Type);
//         let Height_of_Bar = Starting_Y_Coordinate - Ending_Y_Coordinate || 0;
        
//         // // let Key_for_Rectangle_Element = `${X_Tick_Value}-${Assigned_Hex_Color}`;

//         // console.log(Month_Year,"x coordinate:", Function_of_X_Axis(Month_Year) + Function_of_X_Axis.bandwidth())
//         let Data_to_Pass_to_Provider =  {
//                                             "Month_Year": Month_Year, 
//                                             "Day_of_Week": Weekday,
//                                             "Day_of_Week Value": Non_Cumulative_ETH,
//                                             X_Coordinate: Function_of_X_Axis(Month_Year) || 0,
//                                             Y_Coordinate: Y_Position,
//                                             Width: Function_of_X_Axis.bandwidth(),
//                                             Height: Height_of_Bar
//                                         };
                                        
//         // console.table(Data_to_Pass_to_Provider)
//         Weekday_Bars[Month_Year] = <g key={Weekday} id={Weekday}>
//                                         {/*TODO Need to create an interface for Data_to_Pass_to_Provider for bar graph */}
//                                         <Tooltip_Info.Provider value={ Data_to_Pass_to_Provider as any }>
//                                         <Plot_Coordinates></Plot_Coordinates>
//                                         </Tooltip_Info.Provider>
//                                     </g>


//     }
// }
// console.log(Weekday_Bars)