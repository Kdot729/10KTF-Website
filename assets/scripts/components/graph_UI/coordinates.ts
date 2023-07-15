import { Data_Format_of_Basic_Scatter } from "../../type_casting/interface";

function Create_X_Coordinates(X_Axis_Generator: any, Array_Index: Data_Format_of_Basic_Scatter): number
{
    let Arrow_Function_for_Coordinates = (Array_Index: Data_Format_of_Basic_Scatter): Date => new Date(Array_Index["Date"])


    return X_Axis_Generator(Arrow_Function_for_Coordinates(Array_Index));
}

function Create_Y_Coordinates(Y_Axis_Generator: any, Array_Index: Data_Format_of_Basic_Scatter): number
{
    let Arrow_Function_for_Coordinates = (Array_Index: Data_Format_of_Basic_Scatter): number => Array_Index["ETH"] as number;

    return Y_Axis_Generator(Arrow_Function_for_Coordinates(Array_Index));

}   



export async function Plot_Coordinates(Group_Selection: any, data: any, X_Axis_Generator: any, Y_Axis_Generator: any): void
{

   

    let Arrow_Function_Plotting_X = (Array_Index: Data_Format_of_Basic_Scatter) => 
                                                                            {
                                                                                console.log("array", Array_Index)
                                                                                return Create_X_Coordinates(X_Axis_Generator, Array_Index)
                                                                            }

    let Arrow_Function_Plotting_Y = (Array_Index: Data_Format_of_Basic_Scatter) => {
                                                                                return Create_Y_Coordinates(Y_Axis_Generator, Array_Index)
                                                                            }
    
    console.log("Testing plotting")
    console.table(await data)                                                                    
    let Circle_Selection = Group_Selection
                            .selectAll("circle")
                            .data(await data)
                            .enter()

    Circle_Selection
        .append("circle")
        .attr("cx", Arrow_Function_Plotting_X)
        .attr("cy", Arrow_Function_Plotting_Y)
        .style("fill", "blue")

        //Note Determine size of circle
        .attr("r", 5);
}