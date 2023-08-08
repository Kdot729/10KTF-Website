import { useFetch_Data } from "../../data/custom_hooks/custom_hook";
import { scaleOrdinal, stack, ScaleOrdinal } from "d3";
import { Data_Format_of_Monthly_Volume, Data_Format_of_Transactions_Bar } from "../../../type_casting/interface";
import { Hex_Color } from "../../../type_casting/type";
import { Get_Graph_Context } from "../../graph_route/bar/context";
import { Determine_Number_to_Subtract_from_Y_Parameter_of_Translate } from "../axis/bar/generate_y_axis";
import { Determine_X_Axis_Variable} from "../axis/bar/generate_x_axis"

export function Create_Stacked_Bar()
{
    let { Type, Function_of_X_Axis, Function_of_Y_Axis } = Get_Graph_Context();

    let [Stacked_Bar_Data] = useFetch_Data();
    let Color_Palette = Determine_Color_Palette(Stacked_Bar_Data);
    Stacked_Bar_Data = Stacked_Bar_Data.slice(0, 4);

    //Important "function stack(): d3.Stack<any, {[key: string]: number;}, string>" as a return type is giving error
    //Important Confused  what the return type is. So, using
    let Stacked_Data = stack()
                        .keys(Color_Palette.domain())
                        (Stacked_Bar_Data);


    let X_Axis_Variable = Determine_X_Axis_Variable();

    interface Inner_Row_of_Data
    {
        [key: string]: number | Record<string, string | number >;
        First_Index: number;
        Second_Index: number;
        data: Record<string, string | number >;
    }

    let Inner_Loop_for_Rectangle_Elements = (Outer_Row_of_Data: any, Assigned_Hex_Color: Hex_Color, Text_for_Bar: string): JSX.Element => 
    {
        return Outer_Row_of_Data.map(
            (Inner_Row_of_Data: Inner_Row_of_Data): JSX.Element => 
            {
                // console.log(Inner_Row_of_Data)
                let X_Tick_Value = (Inner_Row_of_Data.data[X_Axis_Variable]).toString();
                
                //Important D3 Render top-down. So the "starting" coordinate will be higher than the "ending" coordinate
                let Starting_Y_Coordinate = Function_of_Y_Axis(Inner_Row_of_Data[0]);
                let Ending_Y_Coordinate = Function_of_Y_Axis(Inner_Row_of_Data[1]);
                
                let Y_Position = Ending_Y_Coordinate - Determine_Number_to_Subtract_from_Y_Parameter_of_Translate(Type);
                let Height_of_Bar = Starting_Y_Coordinate - Ending_Y_Coordinate || 0;
                
                let Key_for_Rectangle_Element = `${X_Tick_Value}-${Assigned_Hex_Color}-${Math.random()}`;

                console.log(Key_for_Rectangle_Element)
                //Note If value is "falsy" then use 0
                let X_Parameter_for_Translating = (Function_of_X_Axis(X_Tick_Value) + (Function_of_X_Axis.bandwidth() / 2)) || 0;

                let Transforming_and_Translating = `translate(${X_Parameter_for_Translating}, ${Y_Position + 10})`;

                //TODO Figure how get text inside the bar
                //TODO There's a key error for the transactions graph. I assume its the key for the rectangle. Could be the key for the stacked bar, too
                // console.table(Inner_Row_of_Data)
                let Rectangle_Element = <g key={ Key_for_Rectangle_Element }>
                                            <rect x={ Function_of_X_Axis(X_Tick_Value) } y={ Y_Position }
                                                width={ Function_of_X_Axis.bandwidth() } height={ Height_of_Bar }>
                                            </rect>
                                            <text transform={Transforming_and_Translating} color={"black"}>{Text_for_Bar}</text> 
                                        </g>
                                        

                return Rectangle_Element;
            }
        )
    }

    //Delete? Testing Interface for "Outer_Row_of_Data"
    // type Outer_Row_of_Data =
    // {
    //     First_Index: number;
    //     Second_Index: any;
    //     Third_Index: any;
    //     Fourth_Index: any;
    //     index: number;
    //     key: string;

    // }

    //Note [string, string[]] is a tuple. First index is a string. Second index is a array of strings
    //TODO Need to figure what type "Outer_Row_of_Data" is
    let Stacked_Bars = Stacked_Data.map((Outer_Row_of_Data: any): JSX.Element => 
                            {
                                // console.log(Outer_Row_of_Data)
                                let Assigned_Hex_Color = Color_Palette(Outer_Row_of_Data.key) as Hex_Color;
                                let Key_for_Group_Element = `${Outer_Row_of_Data.key}-${Assigned_Hex_Color}-${Math.random()}`;

                                return (
                                    <g key={ Key_for_Group_Element } fill={ Assigned_Hex_Color }>
                                        { Inner_Loop_for_Rectangle_Elements(Outer_Row_of_Data, Assigned_Hex_Color, Outer_Row_of_Data.key) }
                                    </g>
                                    );
                            });
        
    
    return(
        <g className="stacked-bars">
            { Stacked_Bars }
        </g>
        )
};

//Note Checking undefined because the data is async, so while were waitng for the data. It will be undefined until we get it
//Important Not going to bother checking all of rows. Just checking the first row to make sure to see if it matches one of the interfaces
function Determine_Color_Palette(data: Data_Format_of_Monthly_Volume[] | Data_Format_of_Transactions_Bar[] | undefined): ScaleOrdinal<string, unknown, never>
{
    if (data[0] === undefined)
    {
        return scaleOrdinal()
        .domain([])
        .range([]);
    }
    else if ("Month Year" in data[0])
    {
        return scaleOrdinal()
        .domain(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
        .range(['#F70DD4','#6D05DA','#050FBA', '#03DF22', '#F5F41D', '#EB0707', '#8E053D']);
    }
    else if ("Address" in data[0])
    {
        return scaleOrdinal()
        .domain(["Sold", "Bought"])
        .range(["#F33434","#16F480"]);
    }
};