

export function Testing_Plotting_Coordinates(properties: any)
{
    console.table(properties)
    let Coordinates = 
    properties["data"]
    .map((Data_Row: any) => 
    {

    let xValue = (Data_Row: any) => Data_Row.Date;
    let yValue = (Data_Row: any) => Data_Row.ETH;
    let X_Coordinate = properties.X_Axis_Generator(xValue(Data_Row));
    let Y_Coordinate = properties.Y_Axis_Generator(yValue(Data_Row));

    let Exact_Coordinate = `${X_Coordinate}, ${Y_Coordinate}`;

    return (
        <circle key={Exact_Coordinate} className="mark" cx={X_Coordinate} cy={Y_Coordinate} r={5}></circle>
            )  
    })

    return(
        <g className="Coordinates">
            { Coordinates }
        </g>
    )
}