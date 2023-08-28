import { useFetch_Data } from "../../../custom_hooks/custom_hook";
import { scaleOrdinal, stack, ScaleOrdinal, interpolatePuBu } from "d3";
import { Hex_Color } from "../../../type_casting/type";
import { Get_Graph_Context } from "../../../custom_hooks/graph_context";
import { Determine_Number_to_Subtract_from_Y_Parameter_of_Translate } from "./generate_y_axis";
import { Determine_X_Axis_Variable} from "./generate_x_axis";
import { Returning_Graph_Type_From_useParams } from "../../../custom_hooks/custom_hook";

interface Data_Format_of_Monthly_Volume
{
    //Note When you use a "key" that is a string. It's expecting a "value" that is a "number" or "string"
    [key: string]: number | string;
    "Month Year": string;
    "Monday": number;
    "Tuesday": number;
    "Wednesday": number;
    "Thrusday": number;
    "Friday": number;
    "Saturday": number;
    "Sunday": number;
    "Total Month Sum": number;
};

interface Data_Format_of_Transactions_Bar
{
    //Note When you use a "key" that is a string. It's expecting a "value" that is a "number" or "string"
    [key: string]: number | string;
    "Address": string;
    "Sold": number;
    "Bought": number;
    "Total Transactions": number;
};

export function Create_Stacked_Bar(): JSX.Element
{
    let { Type, Function_of_X_Axis, Function_of_Y_Axis } = Get_Graph_Context();

    let [Stacked_Bar_Data] = useFetch_Data();
    let Color_Palette = Determine_Color_Palette(Stacked_Bar_Data);

    Stacked_Bar_Data = Determine_if_Data_Needs_to_be_Sliced_2(Stacked_Bar_Data);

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

    let Inner_Loop_for_Rectangle_Elements = (Outer_Row_of_Data: any, Assigned_Hex_Color: Hex_Color,  Day_of_Week: string): JSX.Element => 
    {
        return Outer_Row_of_Data.map(
            (Inner_Row_of_Data: Inner_Row_of_Data): JSX.Element => 
            {
                let X_Tick_Value = (Inner_Row_of_Data.data[X_Axis_Variable]).toString();
                
                //Important D3 Render top-down. So the "starting" coordinate will be higher than the "ending" coordinate
                let Starting_Y_Coordinate = Function_of_Y_Axis(Inner_Row_of_Data[0]);
                let Ending_Y_Coordinate = Function_of_Y_Axis(Inner_Row_of_Data[1]);
                
                let Y_Position = Ending_Y_Coordinate - Determine_Number_to_Subtract_from_Y_Parameter_of_Translate(Type);
                let Height_of_Bar = Starting_Y_Coordinate - Ending_Y_Coordinate || 0;
                
                let Key_for_Rectangle_Element = `${X_Tick_Value}-${Assigned_Hex_Color}`;

                //Note If value is "falsy" then use 0
                let X_Parameter_for_Translating = (Function_of_X_Axis(X_Tick_Value) + (Function_of_X_Axis.bandwidth() / 2)) || 0;

                let Transforming_and_Translating = `translate(${X_Parameter_for_Translating}, ${Y_Position + 10})`;

                //TODO Figure how get text inside the bar
                let Rectangle_Element = <g key={ Key_for_Rectangle_Element }>
                                            <rect x={ Function_of_X_Axis(X_Tick_Value) } y={ Y_Position }
                                                width={ Function_of_X_Axis.bandwidth() } height={ Height_of_Bar }>
                                            </rect>
                                            {/*TODO Add text later */}
                                            {/* <text transform={Transforming_and_Translating} color={"black"}>{ Day_of_Week }</text>  */}
                                        </g>
                                        

                return Rectangle_Element;
            });
    };

    //Important Not sure Series<{[key: string]: number;}, string> means for the type of "Outer_Row_of_Data"
    let Stacked_Bars = Stacked_Data.map((Outer_Row_of_Data): JSX.Element => 
                            {
                                // console.log(Outer_Row_of_Data)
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

function Determine_if_Data_Needs_to_be_Sliced_2(Array_of_Values: any): any
{
    let Type = Returning_Graph_Type_From_useParams();
    
    switch (Type)
    {
        case "transactions":
            return Array_of_Values.slice(0, 20);
    };
    return Array_of_Values;
};