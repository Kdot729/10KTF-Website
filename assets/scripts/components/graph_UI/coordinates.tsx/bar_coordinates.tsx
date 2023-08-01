import { Generate_Bar_X_Axis } from "../axis/bar/x_axis";
import { useFetch_Data } from "../../data/custom_hooks/custom_hook";
import { Generate_Y_Axis_Bar } from "../axis/bar/y_axis";
import { scaleOrdinal, stack, ScaleOrdinal } from "d3";
import { Data_Format_of_Monthly_Volume, Data_Format_of_Transactions_Bar } from "../../../type_casting/interface";
import { Hex_Color } from "../../../type_casting/type";
export function Create_Bar_Coordinates(properties: any)
{

    
    let {Type, X_Axis_Variable, Y_Axis_Variable, Upper_Bound_of_Range, Translate_Y_Group_Number_to_Subtract} = properties.graph_info

    let X_Axis_Generator = Generate_Bar_X_Axis(X_Axis_Variable);
    let [Bar_Data] = useFetch_Data();

    let Color_Palette = Determine_Color_Palette(Bar_Data);
    Bar_Data = Bar_Data.slice(0, 4);
    // Testing(Bar_Data)
    // console.table(Bar_Data)
    let Y_Axis_Generator = Generate_Y_Axis_Bar(Y_Axis_Variable, Upper_Bound_of_Range);

    //Important "function stack(): d3.Stack<any, {[key: string]: number;}, string>" as a return type is giving error
    //Important Confused  what the return type is. So, using
    let Stacked_Data = stack()
                        .keys(Color_Palette.domain())
                        (Bar_Data);


    let Bar_Coordinates = Stacked_Data.map((Outer_Row_of_Data) => 
                            {
                            let Assigned_Color = Color_Palette(Outer_Row_of_Data.key) as Hex_Color
                            let Key_for_Group_Element = `${Outer_Row_of_Data.key}-${Assigned_Color}`;

                            return (
                                <g key={ Key_for_Group_Element } fill={ Assigned_Color }>
                                    {Outer_Row_of_Data.map(
                                        (Inner_Row_of_Data) => 
                                        {

                                        let X_Tick_Value = (Inner_Row_of_Data.data[X_Axis_Variable]).toString();
                                        
                                        //Important D3 Render top-down. So the "starting" coordinate will be higher than the "ending" coordinate
                                        let Starting_Y_Coordinate = Y_Axis_Generator(Inner_Row_of_Data[0]);
                                        let Ending_Y_Coordinate = Y_Axis_Generator(Inner_Row_of_Data[1]);
                                        
                                        let Y_Position = Ending_Y_Coordinate - Translate_Y_Group_Number_to_Subtract;
                                        let Height_of_Bar = Starting_Y_Coordinate - Ending_Y_Coordinate || 0;
                                        
                                        let Key_for_Rectangle_Element = `${X_Tick_Value}-${Assigned_Color}`

                                        return (
                                            <rect
                                            key={ Key_for_Rectangle_Element } 
                                            x={ X_Axis_Generator(X_Tick_Value)}
                                            y={ Y_Position }
                                            width={ X_Axis_Generator.bandwidth() }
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

// function Determine_Color_Palette(Type:string): ScaleOrdinal<string, unknown, never>
// {
//     if (Type == "transactions")
//     {
//       return scaleOrdinal()
//                 .domain(["Sold", "Bought"])
//                 .range(["#F33434","#16F480"]);
//     }
//     else if(Type == "volume")
//     {
//         return scaleOrdinal()
//                 .domain(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
//                 .range(['#F70DD4','#6D05DA','#050FBA', '#03DF22', '#F5F41D', '#EB0707', '#8E053D']);
//     }
// }

//Note Checking undefined because the data is async, so while were waitng for the data. It will be undefined until we get it
function Determine_Color_Palette(data: Data_Format_of_Monthly_Volume[] | Data_Format_of_Transactions_Bar[] | undefined): ScaleOrdinal<string, unknown, never>
{
console.table(data[0])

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
    else if ("Date" in data[0])
    {
        return scaleOrdinal()
        .domain(["Sold", "Bought"])
        .range(["#F33434","#16F480"]);
    }


}
