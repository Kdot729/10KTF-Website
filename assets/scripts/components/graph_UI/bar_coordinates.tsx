import { Generate_X_Axis } from "./axis/x_axis";
import { useParams } from "react-router-dom"
import { useFetch_Data } from "../data/custom_hooks/custom_hook";
import { Generate_Y_Axis } from "./axis/y_axis";
import { Data_Format_of_Basic_Scatter } from "../../type_casting/interface";
import { scaleOrdinal, stack } from "d3";

export function Create_Scatter_Coordinates()
{

    let Color_Palette = scaleOrdinal()
                        .domain(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'])
                        .range(['#F70DD4','#6D05DA','#050FBA', '#03DF22', '#F5F41D', '#EB0707', '#8E053D']);
    
    let X_Axis_Generator = Generate_X_Axis();
    let [data] = useFetch_Data();
    
    let Y_Axis_Generator = Generate_Y_Axis();

    //Important "function stack(): d3.Stack<any, {[key: string]: number;}, string>" as a return type is giving error
    //Important Confused  what the return type is. So, using
    let Stacked_Data = stack()
                        .keys(this["Color_Palette"].domain())
                        (data);


    let Testing = data.map((Data_Row: Data_Format_of_Basic_Scatter, index: number) => 
            {

                let Arrow_Function_for_X_Values = (Data_Row: Data_Format_of_Basic_Scatter) => new Date(Data_Row.Date);
                let Arrow_Function_for_Y_Values = (Data_Row: Data_Format_of_Basic_Scatter) => Data_Row.ETH;

                let X_Coordinate = X_Axis_Generator(Arrow_Function_for_X_Values(Data_Row));
                let Y_Coordinate = Y_Axis_Generator(Arrow_Function_for_Y_Values(Data_Row));

                let Key_of_Coordinates = `${index}, ${Data_Row.Hash}`;

                return (
                    <circle key={Key_of_Coordinates} className="mark" cx={X_Coordinate} cy={Y_Coordinate} r={5}></circle>
                        )  
                })
        
    
    return(
        <g className="coordinates">
            { Testing }
        </g>
    )
}