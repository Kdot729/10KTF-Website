import { Generate_X_Axis } from "./axis/x_axis";
import { Generate_Y_Axis } from "./axis/y_axis";

export function Testing_Plotting_Coordinates(properties: any)
{
    let X_Axis_Generator = Generate_X_Axis();
    let Y_Axis_Generator = Generate_Y_Axis(25);

    console.table(properties)
    let Coordinates = 
    properties["data"]
    .map((Data_Row: any) => 
    {

    let xValue = (Data_Row: any) => new Date(Data_Row.Date);
    let yValue = (Data_Row: any) => Data_Row.ETH;
    let X_Coordinate = X_Axis_Generator(xValue(Data_Row));
    let Y_Coordinate = Y_Axis_Generator(yValue(Data_Row));

    console.log(X_Coordinate)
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