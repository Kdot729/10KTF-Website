import { Generate_X_Axis_Bar } from "./axis/x_axis";
import { useFetch_Data } from "../data/custom_hooks/custom_hook";
import { Generate_Y_Axis_Bar } from "./axis/y_axis";
import { scaleOrdinal, stack } from "d3";
import { Data_Format_of_Monthly_Volume } from "../../type_casting/interface";

export function Create_Bar_Coordinates()
{

    let Color_Palette = scaleOrdinal()
                        .domain(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
                        .range(['#F70DD4','#6D05DA','#050FBA', '#03DF22', '#F5F41D', '#EB0707', '#8E053D']);
    
    let X_Axis_Generator = Generate_X_Axis_Bar();
    let [Bar_Data] = useFetch_Data();
    
    let Y_Axis_Generator = Generate_Y_Axis_Bar();

    //Important "function stack(): d3.Stack<any, {[key: string]: number;}, string>" as a return type is giving error
    //Important Confused  what the return type is. So, using
    let Stacked_Data = stack()
                        .keys(Color_Palette.domain())
                        (Bar_Data);


    let Bar_Coordinates = Stacked_Data.map((Row_of_Data, Outer_Index: number) => 
                            {
                            // console.log(Row_of_Data, "1")
                            return (
                                <g key={`group-${Outer_Index}`} fill={Color_Palette(Row_of_Data.key) as string}>
                                    {Row_of_Data.map(
                                        (d, Inner_Index: number) => 
                                        {
                                        console.log(d, "2")
                                        // console.log(d)
                                        let label = String(d.data["Month Year"]);
                                        let Starting_Y_Coordinate = Y_Axis_Generator(d[0]);
                                        let Ending_Y_Coordinate = Y_Axis_Generator(d[1]);

                                        return (
                                            <rect
                                            key={`rect-${Inner_Index}`}
                                            x={X_Axis_Generator(label)}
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