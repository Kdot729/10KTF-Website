import { Generate_Bar_X_Axis } from "../axis/bar/generic_bar_x_axis";
import { useFetch_Data } from "../../data/custom_hooks/custom_hook";
import { Generate_Y_Axis_Bar } from "../axis/bar/generic_bar_y_axis";
import { scaleOrdinal, stack, ScaleOrdinal } from "d3";
import { Data_Format_of_Monthly_Volume } from "../../../type_casting/interface";

export function Create_Bar_Coordinates(properties: any)
{

    let Color_Palette = scaleOrdinal()
                        .domain(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
                        .range(['#F70DD4','#6D05DA','#050FBA', '#03DF22', '#F5F41D', '#EB0707', '#8E053D']);
    
    let X_Axis_Generator = Generate_Bar_X_Axis(properties.x_index_dictionary);
    let [Bar_Data] = useFetch_Data();
    // console.table(Bar_Data)
    Bar_Data = Bar_Data.slice(0, 4);
    let Y_Axis_Generator = Generate_Y_Axis_Bar(properties);

    //Important "function stack(): d3.Stack<any, {[key: string]: number;}, string>" as a return type is giving error
    //Important Confused  what the return type is. So, using
    let Stacked_Data = stack()
                        .keys(Color_Palette.domain())
                        (Bar_Data);


    let Bar_Coordinates = Stacked_Data.map((Outer_Row_of_Data, Outer_Index: number) => 
                            {
                            // console.log(Outer_Row_of_Data, "1")
                            return (
                                <g key={`group-${Outer_Index}`} fill={Color_Palette(Outer_Row_of_Data.key) as string}>
                                    {Outer_Row_of_Data.map(
                                        (Inner_Row_of_Data, Inner_Index: number) => 
                                        {
                                        // console.log(Inner_Row_of_Data, "2")
                                        let X_Tick_Values = (Inner_Row_of_Data.data[properties.x_index_dictionary]).toString();

                                        //Important D3 Render top-down. So the "starting" coordinate will be higher than the "ending" coordinate
                                        let Starting_Y_Coordinate = Y_Axis_Generator(Inner_Row_of_Data[0]);
                                        let Ending_Y_Coordinate = Y_Axis_Generator(Inner_Row_of_Data[1]);
                                        
                                        console.log("bar width", X_Axis_Generator.bandwidth())
                                        return (
                                            <rect
                                            key={`rect-${Inner_Index}`}
                                            x={X_Axis_Generator(X_Tick_Values)}
                                            y={Ending_Y_Coordinate}
                                            width={X_Axis_Generator.bandwidth()}
                                            height={Starting_Y_Coordinate - Ending_Y_Coordinate || 0}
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

function Determine_Color_Palette(Type:string): ScaleOrdinal<string, unknown, never>
{
    if (Type == "transactions")
    {
      return scaleOrdinal()
                .domain(["Sold", "Bought"])
                .range(["#F33434","#16F480"]);
    }
    else if(Type == "volume")
    {
        return scaleOrdinal()
                .domain(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
                .range(['#F70DD4','#6D05DA','#050FBA', '#03DF22', '#F5F41D', '#EB0707', '#8E053D']);
    }
}
// export function Create_Bar_Coordinates(properties: any)
// {


    
//     let X_Axis_Generator = Generate_Bar_X_Axis(properties.x_index_dictionary);
//     let [Bar_Data] = useFetch_Data();
//     // console.table(Bar_Data)
//     Bar_Data = Bar_Data.slice(0, 4);
//     let Y_Axis_Generator = Generate_Y_Axis_Bar(properties);

//     //Important "function stack(): d3.Stack<any, {[key: string]: number;}, string>" as a return type is giving error
//     //Important Confused  what the return type is. So, using
//     let Stacked_Data = stack()
//                         .keys(Color_Palette.domain())
//                         (Bar_Data);


//     let Bar_Coordinates = Stacked_Data.map((Outer_Row_of_Data, Outer_Index: number) => 
//                             {
//                             // console.log(Outer_Row_of_Data, "1")
//                             return (
//                                 <g key={`group-${Outer_Index}`} fill={Color_Palette(Outer_Row_of_Data.key) as string}>
//                                     {Outer_Row_of_Data.map(
//                                         (Inner_Row_of_Data, Inner_Index: number) => 
//                                         {
//                                         // console.log(Inner_Row_of_Data, "2")
//                                         let X_Tick_Values = (Inner_Row_of_Data.data[properties.x_index_dictionary]).toString();

//                                         //Important D3 Render top-down. So the "starting" coordinate will be higher than the "ending" coordinate
//                                         let Starting_Y_Coordinate = Y_Axis_Generator(Inner_Row_of_Data[0]);
//                                         let Ending_Y_Coordinate = Y_Axis_Generator(Inner_Row_of_Data[1]);

//                                         return (
//                                             <rect
//                                             key={`rect-${Inner_Index}`}
//                                             x={X_Axis_Generator(X_Tick_Values)}
//                                             y={Ending_Y_Coordinate - 5}
//                                             width={X_Axis_Generator.bandwidth()}
//                                             height={Starting_Y_Coordinate - Ending_Y_Coordinate || 0}
//                                             />
//                                             );
//                                         }
//                                     )}
//                                 </g>
//                                 );
//                             })
        
    
// }