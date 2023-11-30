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

    let Placeholder = []

    for (const Month_Year in Stacked_Bar_Data){
        // console.log(Month_Year);
        Placeholder.push(<div key={Month_Year} className="testing1"></div>)
        for (const Weekday in Stacked_Bar_Data[Month_Year])
        {

            // console.log(`${JSON.stringify(Stacked_Bar_Data[Month_Year][Weekday], null, 1)}`);
            let Cumulative_ETH = Stacked_Bar_Data[Month_Year][Weekday]["Cumulative ETH"]
            console.log("🚀 ~ file: bar_coordinates.tsx:30 ~ Cumulative_ETH:", Cumulative_ETH);
            
            let Non_Cumulative_ETH = Stacked_Bar_Data[Month_Year][Weekday]["Non Cumulative ETH"]
            console.log("🚀 ~ file: bar_coordinates.tsx:33 ~ Non_Cumulative_ETH:", Non_Cumulative_ETH);

            // //Important D3 Render top-down. So the "starting" coordinate will be higher than the "ending" coordinate
            // //Note If value is "falsy" then use 0
            let Starting_Y_Coordinate = Function_of_Y_Axis(Non_Cumulative_ETH);

            
            let Ending_Y_Coordinate = Function_of_Y_Axis(Cumulative_ETH);
            
            console.log("🚀 ~ file: bar_coordinates.tsx", Starting_Y_Coordinate, Ending_Y_Coordinate);
            let Y_Position = Ending_Y_Coordinate - Determine_Number_to_Subtract_from_Y_Parameter_of_Translate(Type);
            let Height_of_Bar = Starting_Y_Coordinate - Ending_Y_Coordinate || 0;
            
            // // let Key_for_Rectangle_Element = `${X_Tick_Value}-${Assigned_Hex_Color}`;

            console.log(Month_Year,"x coordinate:", Function_of_X_Axis(Month_Year) + Function_of_X_Axis.bandwidth())
            let Data_to_Pass_to_Provider =  {
                                                "Month_Year": Month_Year, 
                                                "Day_of_Week": Weekday,
                                                "Day_of_Week Value": Non_Cumulative_ETH,
                                                X_Coordinate: Function_of_X_Axis(Month_Year) || 0,
                                                Y_Coordinate: Y_Position,
                                                Width: Function_of_X_Axis.bandwidth(),
                                                Height: Height_of_Bar
                                            };
                                            
            // console.table(Data_to_Pass_to_Provider)
            Placeholder.push(
                            <g id="wtf" >
                                {/*TODO Need to create an interface for Data_to_Pass_to_Provider for bar graph */}
                                <Tooltip_Info.Provider value={ Data_to_Pass_to_Provider as any }>
                                <Plot_Coordinates></Plot_Coordinates>
                                </Tooltip_Info.Provider>
                            </g>
                            )

            // console.log(`${JSON.stringify(Stacked_Bar_Data[Month_Year][Weekday]["Cumulative ETH"], null, 1)}`);
          // console.log(`${Weekday}`);
          // for (const Weekday2 in data[Month_Year][Weekday]){
            // console.log(`${JSON.stringify(data[Month_Year][Weekday]["Cumulative ETH"], null, 1)}`);
            // console.log(`${JSON.stringify(data[Month_Year][Weekday], null, 1)}`);
            
          // }
        }
      }

    return Placeholder

}
//! Testing above ------------
export function Old_Create_Stacked_Bar(): JSX.Element
{
    let { Type, Function_of_X_Axis, Function_of_Y_Axis } = Get_Graph_Context();
    let [Stacked_Bar_Data] = useFetch_Data();
    let Color_Palette = Determine_Color_Palette(Stacked_Bar_Data);

    Stacked_Bar_Data = Determine_if_Data_Needs_to_be_Sliced(Stacked_Bar_Data);

    //Important  Confused what "function stack(): d3.Stack<any, {[key: string]: number;}, string>" means
    let Stacked_Data = stack()
                        .keys(Color_Palette.domain())
                        (Stacked_Bar_Data);

    let X_Axis_Variable = Determine_X_Axis_Variable();
    interface Inner_Row_of_Data
    {
        [key: string]: number | Data_Format_of_Monthly_Volume| Data_Format_of_Transactions_Bar;
        0: number;
        1: number;
        data: Data_Format_of_Monthly_Volume| Data_Format_of_Transactions_Bar;
    };

    let Inner_Loop_for_Rectangle_Elements = (Outer_Row_of_Data: any, Assigned_Hex_Color: Hex_Color, Day_of_Week: string): JSX.Element => 
    {
        return Outer_Row_of_Data.map(
            (Inner_Row_of_Data: Inner_Row_of_Data): JSX.Element => 
            {
                console.log(Inner_Row_of_Data)
                let X_Tick_Value = (Inner_Row_of_Data.data[X_Axis_Variable]).toString();
                
                //Important D3 Render top-down. So the "starting" coordinate will be higher than the "ending" coordinate
                //Note If value is "falsy" then use 0
                let Starting_Y_Coordinate = Function_of_Y_Axis(Inner_Row_of_Data[0]);
                let Ending_Y_Coordinate = Function_of_Y_Axis(Inner_Row_of_Data[1]);
                
                let Y_Position = Ending_Y_Coordinate - Determine_Number_to_Subtract_from_Y_Parameter_of_Translate(Type);
                let Height_of_Bar = Starting_Y_Coordinate - Ending_Y_Coordinate || 0;
                
                let Key_for_Rectangle_Element = `${X_Tick_Value}-${Assigned_Hex_Color}`;

                console.log("x coordinate:", Function_of_X_Axis(X_Tick_Value) + Function_of_X_Axis.bandwidth())
                let Data_to_Pass_to_Provider =  {
                                                    "Month_Year":Inner_Row_of_Data.data["Month Year"], 
                                                    "Day_of_Week": Day_of_Week,
                                                    "Day_of_Week Value": Inner_Row_of_Data.data[Day_of_Week],
                                                    X_Coordinate: Function_of_X_Axis(X_Tick_Value) || 0,
                                                    Y_Coordinate: Y_Position,
                                                    Width: Function_of_X_Axis.bandwidth(),
                                                    Height: Height_of_Bar
                                                };
                // console.log(Data_to_Pass_to_Provider)

                return  (
                        <g id="wtf" key={ Key_for_Rectangle_Element }>
                            {/*TODO Need to create an interface for Data_to_Pass_to_Provider for bar graph */}
                            <Tooltip_Info.Provider value={ Data_to_Pass_to_Provider as any }>
                            <Plot_Coordinates></Plot_Coordinates>
                            </Tooltip_Info.Provider>
                        </g>
                        )
                                        
            });
    };

    //Important Not sure Series<{[key: string]: number;}, string> means for the type of "Outer_Row_of_Data"
    let Stacked_Bars = Stacked_Data.map((Outer_Row_of_Data): JSX.Element => 
                            {

                                let Assigned_Hex_Color = Color_Palette(Outer_Row_of_Data.key) as Hex_Color;
                                let Key_for_Group_Element = `${Outer_Row_of_Data.key}-${Assigned_Hex_Color}`;

                                return (
                                    <g key={ Key_for_Group_Element } fill={ Assigned_Hex_Color }>
                                        { Inner_Loop_for_Rectangle_Elements(Outer_Row_of_Data, Assigned_Hex_Color, Outer_Row_of_Data.key) }
                                    </g>
                                    );
                            });
        
    
    return  (
            <g className="stacked-bars">
                { Stacked_Bars }
            </g>
            );
};

type Possible_Data_Format_of_Bar = Data_Format_of_Monthly_Volume[] | Data_Format_of_Transactions_Bar[] | undefined;

//Note Checking undefined because the data is async, so while were waitng for the data. It will be undefined until we get it
//Important Not going to bother checking all of rows. Just checking the first row to make sure to see if it matches one of the interfaces
function Determine_Color_Palette(data: Possible_Data_Format_of_Bar): ScaleOrdinal<string, unknown, never>
{
    if (data[0] === undefined)
    {
        return scaleOrdinal()
        .domain([])
        .range([]);
    }
    else if ("Month Year" in data[0])
    {
        let Color_Scale = [interpolatePuBu(0.1), interpolatePuBu(0.2), interpolatePuBu(0.3), interpolatePuBu(0.4), interpolatePuBu(0.5), interpolatePuBu(0.6), interpolatePuBu(0.7)];
        
        return scaleOrdinal()
        .domain(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
        .range(Color_Scale);
    }
    else if ("Address" in data[0])
    {
        return scaleOrdinal()
        .domain(["Sold", "Bought"])
        .range(["#F33434","#16F480"]);
    }
};
