import { Generate_X_Axis } from "./axis/x_axis";
import { Generate_Y_Axis } from "./axis/y_axis";
import { Data_Format_of_Basic_Scatter } from "../../type_casting/interface";
import { useParams } from "react-router-dom"
export function Create_Scatter_Coordinates(properties: any)
{

    let { NFT } = useParams()
    console.log("NFT", NFT)
    let X_Axis_Generator = Generate_X_Axis();
    let Y_Axis_Generator = Generate_Y_Axis(25);

    console.table(properties)
    let Coordinates = 
    properties["data"]
    .map((Data_Row: Data_Format_of_Basic_Scatter) => 
    {

    let Arrow_Function_for_X_Values = (Data_Row: Data_Format_of_Basic_Scatter): Date => new Date(Data_Row.Date);
    let Arrow_Function_for_Y_Values = (Data_Row: Data_Format_of_Basic_Scatter) => Data_Row.ETH;

    let X_Coordinate = X_Axis_Generator(Arrow_Function_for_X_Values(Data_Row));
    let Y_Coordinate = Y_Axis_Generator(Arrow_Function_for_Y_Values(Data_Row));

    let Key_of_Coordinates = `${X_Coordinate}, ${Y_Coordinate}, ${Data_Row.Date}`;

    return (
        <circle key={Key_of_Coordinates} className="mark" cx={X_Coordinate} cy={Y_Coordinate} r={5}></circle>
            )  
    })

    return(
        <g className="coordinates">
            { Coordinates }
        </g>
    )
}