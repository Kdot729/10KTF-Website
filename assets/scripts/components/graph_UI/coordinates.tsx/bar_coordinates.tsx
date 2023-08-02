import { useFetch_Data } from "../../data/custom_hooks/custom_hook";
import { scaleOrdinal, stack, ScaleOrdinal } from "d3";
import { Data_Format_of_Monthly_Volume, Data_Format_of_Transactions_Bar } from "../../../type_casting/interface";
import { Hex_Color } from "../../../type_casting/type";
import { Getting_Context } from "../../graph_route/bar/context";
import { Determine_How_Much_to_Subtract_from_Y_Parameter_of_Translate } from "../axis/bar/generate_y_axis";

export function Create_Bar_Coordinates()
{
    let { Type, Function_of_X_Axis, Function_of_Y_Axis }= Getting_Context();

    // let { Function_of_X_Axis, Function_of_Y_Axis, type } = properties;

    let [Bar_Data] = useFetch_Data();

    let Color_Palette = Determine_Color_Palette(Bar_Data);
    Bar_Data = Bar_Data.slice(0, 4);

    //Important "function stack(): d3.Stack<any, {[key: string]: number;}, string>" as a return type is giving error
    //Important Confused  what the return type is. So, using
    let Stacked_Data = stack()
                        .keys(Color_Palette.domain())
                        (Bar_Data);


    let X_Axis_Variable = Determine_X_Axis_Variable(Bar_Data);
    let Bar_Coordinates = Stacked_Data.map((Outer_Row_of_Data) => 
                            {
                            let Assigned_Hex_Color = Color_Palette(Outer_Row_of_Data.key) as Hex_Color
                            let Key_for_Group_Element = `${Outer_Row_of_Data.key}-${Assigned_Hex_Color}`;

                            return (
                                <g key={ Key_for_Group_Element } fill={ Assigned_Hex_Color }>
                                    {Outer_Row_of_Data.map(
                                        (Inner_Row_of_Data) => 
                                        {


                                        let X_Tick_Value = (Inner_Row_of_Data.data[X_Axis_Variable]).toString();
                                        
                                        //Important D3 Render top-down. So the "starting" coordinate will be higher than the "ending" coordinate
                                        let Starting_Y_Coordinate = Function_of_Y_Axis(Inner_Row_of_Data[0]);
                                        let Ending_Y_Coordinate = Function_of_Y_Axis(Inner_Row_of_Data[1]);
                                        
                                        let Y_Position = Ending_Y_Coordinate - Determine_How_Much_to_Subtract_from_Y_Parameter_of_Translate(Type);
                                        let Height_of_Bar = Starting_Y_Coordinate - Ending_Y_Coordinate || 0;
                                        
                                        let Key_for_Rectangle_Element = `${X_Tick_Value}-${Assigned_Hex_Color}`

                                        return (
                                            <rect
                                            key={ Key_for_Rectangle_Element } 
                                            x={ Function_of_X_Axis(X_Tick_Value)}
                                            y={ Y_Position }
                                            width={ Function_of_X_Axis.bandwidth() }
                                            height={ Height_of_Bar }
                                            />
                                            );
                                        }
                                    )}
                                </g>
                                );
                            })
        
    
    return(
        <g className="coordinates">
            { Bar_Coordinates }
        </g>
    )
}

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
}

//Note Checking undefined because the data is async, so while were waitng for the data. It will be undefined until we get it
//Important Not going to bother checking all of rows. Just checking the first row to make sure to see if it matches one of the interfaces
function Determine_X_Axis_Variable(data: Data_Format_of_Monthly_Volume[] | Data_Format_of_Transactions_Bar[] | undefined): string
{
    if (data[0] === undefined)
    {
        return ""
    }
    else if ("Month Year" in data[0])
    {
        return "Month Year"
    }
    else if ("Address" in data[0])
    {
        return "Address"
    }
}
