import { Generate_X_Axis } from "./axis/x_axis";
import { useFetch } from "../data/custom_hooks/custom_hook";
import { Generate_Y_Axis } from "./axis/y_axis";
import { Data_Format_of_Basic_Scatter } from "../../type_casting/interface";
import { useFetch_and_Get_Y_Axis_Generator } from "../data/custom_hooks/custom_hook";
export function Create_Scatter_Coordinates()
{


    let X_Axis_Generator = Generate_X_Axis();
    let data = useFetch();
    
    // let Y_Axis_Generator = useFetch_and_Get_Y_Axis_Generator();

    let Coordinates = 
    data
    .map((Data_Row: Data_Format_of_Basic_Scatter) => 
    {

        console.log(Data_Row)
    // let Arrow_Function_for_X_Values = (Data_Row: Data_Format_of_Basic_Scatter): Date => new Date(Data_Row.Date);
    // let Arrow_Function_for_Y_Values = (Data_Row: Data_Format_of_Basic_Scatter) => Data_Row.ETH;

    // let X_Coordinate = X_Axis_Generator(Arrow_Function_for_X_Values(Data_Row));
    // let Y_Coordinate = Y_Axis_Generator(Arrow_Function_for_Y_Values(Data_Row));

    // let Key_of_Coordinates = `${X_Coordinate}, ${Y_Coordinate}, ${Data_Row.Date}`;

    // return (
    //     <circle key={Key_of_Coordinates} className="mark" cx={X_Coordinate} cy={Y_Coordinate} r={5}></circle>
    //         )  
    })

    return(
        <g className="coordinates">
            {/* { Coordinates } */}
        </g>
    )
}