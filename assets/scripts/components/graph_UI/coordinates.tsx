import { Data_Format_of_Basic_Scatter } from "../../type_casting/interface";

async function Create_X_Coordinates(X_Axis_Generator: any, Array_Index: Data_Format_of_Basic_Scatter): Promise<number>
{
    let Arrow_Function_for_Coordinates = (Array_Index: Data_Format_of_Basic_Scatter): Date => new Date(Array_Index["Date"])

    let Return_Value = await X_Axis_Generator(Arrow_Function_for_Coordinates(Array_Index));
    return Return_Value
}

async function Create_Y_Coordinates(Y_Axis_Generator: any, Array_Index: Data_Format_of_Basic_Scatter): Promise<number>
{
    let Arrow_Function_for_Coordinates = (Array_Index: Data_Format_of_Basic_Scatter): number => Array_Index["ETH"] as number;

    let Return_Value = await Y_Axis_Generator(Arrow_Function_for_Coordinates(Array_Index));
    return Return_Value

}   



export async function Plot_Coordinates(Group_Selection: any, data: any, X_Axis_Generator: any, Y_Axis_Generator: any)
{

   

    let Arrow_Function_Plotting_X = async(Array_Index: Data_Format_of_Basic_Scatter) => 
                                                                            {
                                                                                let Return_Value = await Create_X_Coordinates(await X_Axis_Generator, Array_Index);
                                                                                // console.log(Return_Value)
                                                                                Return_Value
                                                                            }


    let Arrow_Function_Plotting_Y = async(Array_Index: Data_Format_of_Basic_Scatter) => 
                                                                            {
                                                                                let Return_Value = await Create_Y_Coordinates(await Y_Axis_Generator, Array_Index);
                                                                                console.log(Return_Value)
                                                                                return Return_Value;
                                                                            }
    
                                                               
    // let Circle_Selection = Group_Selection
    //                         .selectAll("circle")
    //                         .data(await data)
    //                         .enter()
    //TODO NEed to impement a Promise.all somewhere in this file, I think
    // Promise.all(Circle_Selection
    //     .append("circle")
    //     .attr("cx", Arrow_Function_Plotting_X)
    //     .attr("cy", Arrow_Function_Plotting_Y)
    //     .style("fill", "blue")

    //     //Note Determine size of circle
    //     .attr("r", 5))

    // return data.map((data_row:any) => (
    //     <circle
    //       className="mark"
    //       cx={Arrow_Function_Plotting_X(data_row)}
    //       cy={yScale(yValue(data_row))}
    //       r={5}
    //     >
    //     </circle>
    //   ))
    
}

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